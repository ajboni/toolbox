import {
  DRAWING_WORDS_ALARM_KEY,
  clockProgress,
  formatTime,
  isBucket,
  shuffle,
  wordsFor,
  type Bucket,
} from '../lib/drawingWords';
import { readStoredState, writeStoredState } from '../lib/persistedState';

interface Copy {
  ready: string;
  readyHint: string;
  timeUp: string;
  paused: string;
  start: string;
  startClock: string;
  pause: string;
  resume: string;
  correct: string;
  skip: string;
  nextRound: string;
  turn: string;
  teamNames: [string, string];
  alarm: string;
  muteAlarm: string;
  unmuteAlarm: string;
}

const root = document.querySelector<HTMLElement>('[data-drawing-words]');

if (root) {
  const copyScript = document.querySelector<HTMLScriptElement>('[data-drawing-words-copy]');
  const copy: Copy = copyScript?.textContent
    ? JSON.parse(copyScript.textContent)
    : {
        ready: 'Ready?',
        readyHint: 'Press Start to see the first word.',
        timeUp: 'Time is up.',
        paused: 'Paused.',
        start: 'Start',
        startClock: 'Start clock',
        pause: 'Pause',
        resume: 'Resume',
        correct: 'Got it',
        skip: 'Skip',
        nextRound: 'Next round',
        turn: 'Turn',
        teamNames: ['Team A', 'Team B'],
        alarm: 'Alarm',
        muteAlarm: 'Mute alarm',
        unmuteAlarm: 'Unmute alarm',
      };

  const locale = root.dataset.locale === 'es' ? 'es' : 'en';
  const clock = root.querySelector<HTMLElement>('[data-clock]');
  const bigClock = root.querySelector<HTMLElement>('[data-big-clock]');
  const progressBar = root.querySelector<HTMLElement>('[data-clock-progress]');
  const clockStatus = root.querySelector<HTMLElement>('[data-clock-status]');
  const clockTeam = root.querySelector<HTMLElement>('[data-clock-team]');
  const word = root.querySelector<HTMLElement>('[data-word]');
  const hint = root.querySelector<HTMLElement>('[data-hint]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const startButton = root.querySelector<HTMLButtonElement>('[data-start]');
  const resetButton = root.querySelector<HTMLButtonElement>('[data-reset]');
  const correctButton = root.querySelector<HTMLButtonElement>('[data-correct]');
  const skipButton = root.querySelector<HTMLButtonElement>('[data-skip]');
  const levelSelect = root.querySelector<HTMLSelectElement>('[data-level]');
  const secondsSelect = root.querySelector<HTMLSelectElement>('[data-seconds]');
  const turnLabel = root.querySelector<HTMLElement>('[data-turn]');
  const resetScoresButton = root.querySelector<HTMLButtonElement>('[data-reset-scores]');
  const teamCards = Array.from(root.querySelectorAll<HTMLElement>('[data-team]'));
  const scoreLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-score]'));
  const alarmToggles = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-alarm-toggle]'));
  const dialog = root.querySelector<HTMLDialogElement>('[data-clock-dialog]');
  const clockPause = root.querySelector<HTMLButtonElement>('[data-clock-pause]');
  const clockNext = root.querySelector<HTMLButtonElement>('[data-clock-next]');
  const clockCorrect = root.querySelector<HTMLButtonElement>('[data-clock-correct]');
  const clockSkip = root.querySelector<HTMLButtonElement>('[data-clock-skip]');
  const clockExit = root.querySelector<HTMLButtonElement>('[data-clock-exit]');
  const clockFlash = root.querySelector<HTMLElement>('[data-clock-flash]');

  const activeCard = ['border-lime-400', 'dark:border-lime-600'];
  const idleCard = ['border-zinc-200', 'dark:border-zinc-800'];
  const normalClock = ['text-zinc-900', 'dark:text-zinc-100'];
  const warningClock = ['text-amber-600', 'dark:text-amber-400'];
  const alarmClock = ['text-rose-600', 'dark:text-rose-400'];
  const normalBar = ['bg-lime-500'];
  const warningBar = ['bg-amber-500'];
  const alarmBar = ['bg-rose-500'];

  const storedAlarm = readStoredState(DRAWING_WORDS_ALARM_KEY, 'local');
  let alarmOn = Number(storedAlarm?.on) !== 0;

  let alarmContext: AudioContext | null = null;
  let wakeLock: WakeLockSentinel | null = null;
  let wakeLockPending = false;

  let bucket: Bucket = isBucket(levelSelect?.value ?? '') ? (levelSelect!.value as Bucket) : 'medium';
  let roundSeconds = Number(secondsSelect?.value ?? 60) || 60;
  let remaining = roundSeconds;
  let running = false;
  let clockStarted = false;
  let ended = false;
  let deadline = 0;
  let timer = 0;
  let current = '';
  let lastWord = '';
  let scores = [0, 0];
  let turn = 0;
  const queues: Partial<Record<Bucket, string[]>> = {};

  type AudioContextCtor = typeof AudioContext;

  function audioCtor(): AudioContextCtor | null {
    const scope = globalThis as typeof globalThis & {
      AudioContext?: AudioContextCtor;
      webkitAudioContext?: AudioContextCtor;
    };
    return scope.AudioContext ?? scope.webkitAudioContext ?? null;
  }

  const AudioCtor = audioCtor();

  function ensureAudio(): AudioContext | null {
    if (!AudioCtor) return null;
    if (!alarmContext) {
      try {
        alarmContext = new AudioCtor();
      } catch {
        return null;
      }
    }
    if (alarmContext.state === 'suspended') void alarmContext.resume().catch(() => {});
    return alarmContext;
  }

  function playTone(context: AudioContext, frequency: number, start: number, duration: number): void {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
    gain.gain.setValueAtTime(0.25, start + duration - 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  function scheduleAlarm(context: AudioContext): void {
    const now = context.currentTime;
    [0, 0.32, 0.64].forEach((offset, index) => {
      playTone(context, index === 1 ? 1174 : 880, now + offset, 0.18);
    });
  }

  function playAlarm(): void {
    if (!alarmOn) return;

    const context = ensureAudio();
    if (context) {
      if (context.state === 'suspended') {
        void context.resume().then(() => scheduleAlarm(context)).catch(() => {});
      } else {
        scheduleAlarm(context);
      }
    }

    if (typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([180, 90, 180, 90, 320]);
      } catch {
        // Ignore unsupported or blocked vibration.
      }
    }
  }

  function flashAlarm(): void {
    if (!clockFlash) return;
    clockFlash.classList.remove('is-flashing');
    void clockFlash.offsetWidth;
    clockFlash.classList.add('is-flashing');
    window.setTimeout(() => clockFlash.classList.remove('is-flashing'), 1600);
  }

  async function requestWakeLock(): Promise<void> {
    if (typeof navigator.wakeLock?.request !== 'function') return;
    if (document.visibilityState !== 'visible' || wakeLock || wakeLockPending) return;

    wakeLockPending = true;

    try {
      const sentinel = await navigator.wakeLock.request('screen');

      if (!running || wakeLock) {
        void sentinel.release().catch(() => {});
        return;
      }

      wakeLock = sentinel;
      wakeLock.addEventListener('release', () => {
        wakeLock = null;
      });
    } catch {
      wakeLock = null;
    } finally {
      wakeLockPending = false;
    }
  }

  function releaseWakeLock(): void {
    if (!wakeLock) return;
    const sentinel = wakeLock;
    wakeLock = null;
    void sentinel.release().catch(() => {});
  }

  function setClockTone(element: HTMLElement | null, tone: 'normal' | 'warning' | 'alarm'): void {
    if (!element) return;
    for (const className of [...normalClock, ...warningClock, ...alarmClock]) {
      element.classList.remove(className);
    }
    const classes = tone === 'alarm' ? alarmClock : tone === 'warning' ? warningClock : normalClock;
    classes.forEach((className) => element.classList.add(className));
  }

  function setBarTone(tone: 'normal' | 'warning' | 'alarm'): void {
    if (!progressBar) return;
    for (const className of [...normalBar, ...warningBar, ...alarmBar]) {
      progressBar.classList.remove(className);
    }
    const classes = tone === 'alarm' ? alarmBar : tone === 'warning' ? warningBar : normalBar;
    classes.forEach((className) => progressBar.classList.add(className));
  }

  function setClockText(): void {
    const text = formatTime(remaining);
    if (clock) clock.textContent = text;
    if (bigClock) bigClock.textContent = text;
    if (progressBar) progressBar.style.width = `${clockProgress(remaining, roundSeconds) * 100}%`;

    const tone = remaining === 0 ? 'alarm' : remaining <= 5 ? 'alarm' : remaining <= 10 ? 'warning' : 'normal';
    setClockTone(clock, tone);
    setClockTone(bigClock, tone);
    setBarTone(tone);
  }

  function setStatus(text: string | null): void {
    if (!status) return;
    status.textContent = text ?? '';
    status.hidden = !text;
  }

  function setClockStatus(text: string | null): void {
    if (!clockStatus) return;
    clockStatus.textContent = text ?? '';
  }

  function setWord(text: string): void {
    current = text;
    if (word) word.textContent = text;
    if (hint) hint.hidden = true;
    if (correctButton) correctButton.disabled = true;
    if (skipButton) skipButton.disabled = true;
  }

  function setStartLabel(): void {
    if (!startButton) return;

    if (running) {
      startButton.textContent = copy.pause;
    } else if (!current) {
      startButton.textContent = copy.start;
    } else if (clockStarted) {
      startButton.textContent = copy.resume;
    } else {
      startButton.textContent = copy.startClock;
    }
  }

  function renderTeams(): void {
    scoreLabels.forEach((label, index) => {
      label.textContent = String(scores[index] ?? 0);
    });

    teamCards.forEach((card, index) => {
      const active = index === turn;
      card.classList.toggle(activeCard[0], active);
      card.classList.toggle(activeCard[1], active);
      card.classList.toggle(idleCard[0], !active);
      card.classList.toggle(idleCard[1], !active);
    });

    const name = copy.teamNames[turn] ?? '';
    if (turnLabel) turnLabel.textContent = name;
    if (clockTeam) clockTeam.textContent = name;
  }

  function renderAlarm(): void {
    alarmToggles.forEach((button) => {
      button.setAttribute('aria-pressed', String(alarmOn));
      button.setAttribute('aria-label', copy.alarm);
      button.setAttribute('title', alarmOn ? copy.muteAlarm : copy.unmuteAlarm);
      button.querySelector<SVGElement>('[data-alarm-on]')?.classList.toggle('hidden', !alarmOn);
      button.querySelector<SVGElement>('[data-alarm-off]')?.classList.toggle('hidden', alarmOn);
    });
  }

  function updateClockControls(): void {
    if (clockPause) {
      clockPause.hidden = remaining === 0;
      clockPause.textContent = running ? copy.pause : copy.resume;
    }

    if (clockNext) clockNext.hidden = remaining !== 0;

    if (clockCorrect) {
      clockCorrect.hidden = remaining === 0;
      clockCorrect.disabled = !running;
    }

    if (clockSkip) {
      clockSkip.hidden = remaining === 0;
      clockSkip.disabled = !running;
    }

    if (correctButton) correctButton.disabled = true;
    if (skipButton) skipButton.disabled = true;
  }

  function queueFor(requested: Bucket): string[] {
    const queue = queues[requested];
    if (queue) return queue;
    const created = shuffle(wordsFor(locale, requested));
    queues[requested] = created;
    return created;
  }

  function takeWord(): string {
    const queue = queueFor(bucket);
    if (queue.length === 0) {
      queue.push(...shuffle(wordsFor(locale, bucket)));
    }

    let next = queue.pop() ?? '';
    if (next === lastWord && queue.length > 0) {
      const other = queue.pop() ?? '';
      queue.push(next);
      next = other;
    }

    lastWord = next;
    return next;
  }

  function dealWord(): void {
    setWord(takeWord());
    setStatus(null);
    setClockStatus(null);
  }

  function stopClock(): void {
    if (timer) window.clearInterval(timer);
    timer = 0;
    running = false;
    releaseWakeLock();
    setStartLabel();
    updateClockControls();
  }

  function tick(): void {
    remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    setClockText();

    if (remaining > 0) return;

    finishRound();
  }

  function startClock(): void {
    clockFlash?.classList.remove('is-flashing');

    if (remaining <= 0) {
      remaining = roundSeconds;
      setClockText();
    }

    ensureAudio();
    ended = false;
    clockStarted = true;
    running = true;
    deadline = Date.now() + remaining * 1000;
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(tick, 200);
    setStatus(null);
    setClockStatus(null);
    setStartLabel();
    updateClockControls();
    void requestWakeLock();
  }

  function pauseClock(): void {
    stopClock();
    setClockStatus(copy.paused);
  }

  function togglePause(): void {
    if (running) {
      pauseClock();
    } else if (remaining > 0) {
      startClock();
    } else {
      nextRound();
    }
  }

  function finishRound(): void {
    if (ended) return;
    ended = true;
    remaining = 0;
    stopClock();
    setClockText();
    setClockStatus(copy.timeUp);
    setStatus(copy.timeUp);
    playAlarm();
    flashAlarm();
  }

  function openClock(): void {
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.body.classList.add('overflow-hidden');
    dialog.focus();
  }

  function closeClock(): void {
    if (dialog?.open) dialog.close();
  }

  function startAction(): void {
    if (dialog?.open) {
      togglePause();
      return;
    }

    if (!current) {
      remaining = roundSeconds;
      ended = false;
      clockStarted = false;
      dealWord();
      setClockText();
      setStartLabel();
      updateClockControls();
      return;
    }

    if (remaining === 0) {
      remaining = roundSeconds;
      ended = false;
      clockStarted = false;
      dealWord();
    }

    openClock();
    startClock();
  }

  function gotIt(): void {
    if (!current || !running || remaining === 0) return;

    scores[turn] = (scores[turn] ?? 0) + 1;
    renderTeams();
    stopClock();
    dealWord();
    closeClock();
  }

  function skipWord(): void {
    if (!current || !running || remaining === 0) return;

    stopClock();
    dealWord();
    closeClock();
  }

  function nextRound(): void {
    stopClock();
    clockFlash?.classList.remove('is-flashing');
    turn = turn === 0 ? 1 : 0;
    remaining = roundSeconds;
    ended = false;
    clockStarted = false;
    renderTeams();
    dealWord();
    setClockText();
    setClockStatus(null);
    closeClock();
    setStartLabel();
    updateClockControls();
  }

  function reset(): void {
    stopClock();
    clockFlash?.classList.remove('is-flashing');
    remaining = roundSeconds;
    ended = false;
    clockStarted = false;
    current = '';
    lastWord = '';
    setClockText();
    setClockStatus(null);
    setStatus(null);
    if (word) word.textContent = copy.ready;
    if (hint) hint.hidden = false;
    closeClock();
    setStartLabel();
    updateClockControls();
  }

  function resetScores(): void {
    scores = [0, 0];
    turn = 0;
    renderTeams();
  }

  function exitClock(): void {
    if (remaining === 0) {
      reset();
      return;
    }

    pauseClock();
    closeClock();
  }

  function toggleAlarm(): void {
    alarmOn = !alarmOn;
    writeStoredState(DRAWING_WORDS_ALARM_KEY, { on: alarmOn ? 1 : 0 }, 'local');
    if (alarmOn) ensureAudio();
    renderAlarm();
  }

  startButton?.addEventListener('click', startAction);
  resetButton?.addEventListener('click', reset);
  correctButton?.addEventListener('click', gotIt);
  skipButton?.addEventListener('click', skipWord);
  resetScoresButton?.addEventListener('click', resetScores);
  alarmToggles.forEach((button) => button.addEventListener('click', toggleAlarm));

  clockPause?.addEventListener('click', togglePause);
  clockNext?.addEventListener('click', nextRound);
  clockCorrect?.addEventListener('click', gotIt);
  clockSkip?.addEventListener('click', skipWord);
  clockExit?.addEventListener('click', exitClock);

  dialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    exitClock();
  });

  dialog?.addEventListener('close', () => {
    document.body.classList.remove('overflow-hidden');
    releaseWakeLock();
    startButton?.focus();
  });

  levelSelect?.addEventListener('change', () => {
    bucket = isBucket(levelSelect.value) ? levelSelect.value : 'medium';
    lastWord = '';
    reset();
  });

  secondsSelect?.addEventListener('change', () => {
    const seconds = Number(secondsSelect.value);
    roundSeconds = Number.isFinite(seconds) && seconds > 0 ? seconds : 60;
    reset();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && running) void requestWakeLock();
  });

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const target = event.target as HTMLElement | null;
    const formField =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable);
    if (formField) return;

    if (target?.tagName === 'BUTTON') {
      if (event.key.toLowerCase() === 's') {
        event.preventDefault();
        skipWord();
      }
      return;
    }

    if (event.code === 'Space') {
      event.preventDefault();
      if (dialog?.open) togglePause();
      else startAction();
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      gotIt();
      return;
    }

    if (event.key.toLowerCase() === 's') {
      event.preventDefault();
      skipWord();
    }
  });

  setClockText();
  renderTeams();
  renderAlarm();
  setStartLabel();
  updateClockControls();
}

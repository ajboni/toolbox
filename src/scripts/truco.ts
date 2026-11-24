import {
  TRUCO_STORAGE_KEY,
  addPoints,
  boxCount,
  boxStrokes,
  createTruco,
  isBuena,
  isTrucoTarget,
  remainingPoints,
  removePoints,
  resetTruco,
  sanitizeTruco,
  setTarget,
  undoPoints,
  winnerOf,
  type TrucoState,
  type TrucoTarget,
  type TrucoTeam,
} from '../lib/truco';
import { readStoredJson, writeStoredJson } from '../lib/persistedState';
import { readUrlState, writeUrlState } from '../lib/urlState';

interface Copy {
  teamNames: [string, string];
  remaining: string;
  winner: string;
  malas: string;
  buenas: string;
  addOne: string;
  resetConfirm: string;
}

const root = document.querySelector<HTMLElement>('[data-truco]');

if (root) {
  const copyScript = document.querySelector<HTMLScriptElement>('[data-truco-copy]');
  const copy: Copy = copyScript?.textContent
    ? JSON.parse(copyScript.textContent)
    : {
        teamNames: ['Us', 'Them'],
        remaining: 'to go',
        winner: 'Winner',
        malas: 'Malas',
        buenas: 'Buenas',
        addOne: 'Add one point to',
        resetConfirm: 'Start a new game?',
      };

  const locale = root.dataset.locale === 'es' ? 'es' : 'en';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STROKE_LINES: Array<[number, number, number, number]> = [
    [4, 4, 36, 4],
    [4, 4, 4, 36],
    [4, 36, 36, 36],
    [36, 4, 36, 36],
    [8, 8, 32, 32],
  ];

  const scoreLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-score]'));
  const remainingLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-remaining]'));
  const statusLabels = Array.from(root.querySelectorAll<HTMLElement>('[data-status]'));
  const columns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-team]'));
  const boxesContainers = Array.from(root.querySelectorAll<HTMLElement>('[data-boxes]'));
  const undoButton = root.querySelector<HTMLButtonElement>('[data-undo]');
  const winnerBanner = root.querySelector<HTMLElement>('[data-winner]');
  const winnerText = root.querySelector<HTMLElement>('[data-winner-text]');
  const hint = root.querySelector<HTMLElement>('[data-hint]');
  const settings = root.querySelector<HTMLDialogElement>('[data-settings]');
  const targetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-target]'));
  const extraInput = root.querySelector<HTMLInputElement>('[data-extra-input]');

  const stored = readStoredJson<TrucoState>(TRUCO_STORAGE_KEY, sanitizeTruco, 'local');
  let state: TrucoState = stored ?? createTruco();

  const urlTarget = readUrlState({ to: 'number' }).to;
  if (isTrucoTarget(urlTarget)) state = setTarget(state, urlTarget);

  const LONG_PRESS_MS = 500;
  let longPressTimer = 0;
  let pressTeam: TrucoTeam | null = null;
  let pressPointer: number | null = null;
  let pressOrigin: { x: number; y: number } | null = null;
  let suppressTeam: TrucoTeam | null = null;
  let suppressUntil = 0;

  let strokes: SVGLineElement[][][] = [[], []];
  let placeholders: SVGRectElement[][] = [[], []];
  let builtTarget: TrucoTarget | null = null;

  function buildBoxes(): void {
    if (builtTarget === state.target) return;
    builtTarget = state.target;
    strokes = [[], []];
    placeholders = [[], []];

    boxesContainers.forEach((container, team) => {
      container.replaceChildren();

      for (let box = 0; box < boxCount(state.target); box += 1) {
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 40 40');
        svg.setAttribute(
          'class',
          'h-11 w-11 shrink-0 text-zinc-700 dark:text-zinc-300 sm:h-14 sm:w-14',
        );
        svg.setAttribute('aria-hidden', 'true');

        const rect = document.createElementNS(SVG_NS, 'rect');
        rect.setAttribute('x', '4');
        rect.setAttribute('y', '4');
        rect.setAttribute('width', '32');
        rect.setAttribute('height', '32');
        rect.setAttribute('rx', '1');
        rect.setAttribute('fill', 'none');
        rect.setAttribute('stroke', 'currentColor');
        rect.setAttribute('stroke-width', '1.5');
        rect.setAttribute('class', 'truco-placeholder');
        svg.append(rect);
        placeholders[team].push(rect);

        const lines: SVGLineElement[] = [];

        for (const [x1, y1, x2, y2] of STROKE_LINES) {
          const line = document.createElementNS(SVG_NS, 'line');
          line.setAttribute('x1', String(x1));
          line.setAttribute('y1', String(y1));
          line.setAttribute('x2', String(x2));
          line.setAttribute('y2', String(y2));
          line.setAttribute('pathLength', '1');
          line.setAttribute('stroke', 'currentColor');
          line.setAttribute('stroke-width', '2.5');
          line.setAttribute('stroke-linecap', 'round');
          line.setAttribute('class', 'truco-stroke');
          svg.append(line);
          lines.push(line);
        }

        container.append(svg);
        strokes[team].push(lines);
      }
    });
  }

  function remainingText(team: TrucoTeam): string {
    const value = remainingPoints(state, team);
    return locale === 'es' ? `${copy.remaining} ${value}` : `${value} ${copy.remaining}`;
  }

  function commit(): void {
    writeStoredJson(TRUCO_STORAGE_KEY, state, 'local');
    writeUrlState({ to: 'number' }, { to: state.target }, { defaults: { to: 30 } });
    render();
  }

  function render(): void {
    buildBoxes();

    const winner = winnerOf(state);
    const finished = winner !== null;

    for (const team of [0, 1] as const) {
      const shown = Math.min(state.scores[team], state.target);

      if (scoreLabels[team]) scoreLabels[team].textContent = String(shown);
      if (remainingLabels[team]) remainingLabels[team].textContent = remainingText(team);
      if (statusLabels[team]) {
        statusLabels[team].textContent = isBuena(state, team) ? copy.buenas : copy.malas;
      }

      boxStrokes(shown, state.target).forEach((count, box) => {
        const lines = strokes[team][box] ?? [];
        lines.forEach((line, index) => {
          line.classList.toggle('is-on', index < count);
        });

        const placeholder = placeholders[team][box];
        if (placeholder) placeholder.classList.toggle('is-hidden', count > 0);
      });

      const column = columns[team];
      if (column) {
        column.disabled = finished;
        column.setAttribute('aria-label', `${copy.addOne} ${copy.teamNames[team]} (${shown})`);
        const isWinner = winner === team;
        column.classList.toggle('border-lime-300', isWinner);
        column.classList.toggle('dark:border-lime-800', isWinner);
        column.classList.toggle('bg-lime-50', isWinner);
        column.classList.toggle('dark:bg-lime-950', isWinner);
      }
    }

    targetButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.target) === state.target));
    });

    if (undoButton) undoButton.disabled = state.history.length === 0;

    if (hint) hint.hidden = state.scores[0] + state.scores[1] > 0;

    if (winnerBanner) {
      winnerBanner.hidden = winner === null;
      if (winnerText) {
        winnerText.textContent = winner === null ? '' : `${copy.winner}: ${copy.teamNames[winner]}`;
      }
    }
  }

  let lastTeam: TrucoTeam | null = null;
  let lastAdd = 0;

  function add(team: TrucoTeam, points = 1): void {
    const now = performance.now();
    if (team === lastTeam && now - lastAdd < 60) return;

    lastTeam = team;
    lastAdd = now;
    state = addPoints(state, team, points);
    if (navigator.vibrate) navigator.vibrate(8);
    commit();
  }

  function subtract(team: TrucoTeam): void {
    const next = removePoints(state, team);
    if (next === state) return;

    state = next;
    if (navigator.vibrate) navigator.vibrate(20);

    const column = columns[team];
    if (column) {
      column.classList.remove('truco-subtract');
      void column.offsetWidth;
      column.classList.add('truco-subtract');
      column.addEventListener('animationend', () => column.classList.remove('truco-subtract'), {
        once: true,
      });
    }

    commit();
  }

  function cancelLongPress(): void {
    if (longPressTimer) window.clearTimeout(longPressTimer);
    longPressTimer = 0;
    pressTeam = null;
    pressPointer = null;
    pressOrigin = null;
  }

  root.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;

    const column = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-team]');
    if (!column || column.disabled) return;

    cancelLongPress();
    pressTeam = Number(column.dataset.team) === 1 ? 1 : 0;
    pressPointer = event.pointerId;
    pressOrigin = { x: event.clientX, y: event.clientY };

    longPressTimer = window.setTimeout(() => {
      longPressTimer = 0;
      const team = pressTeam;
      cancelLongPress();

      if (team === null) return;

      suppressTeam = team;
      suppressUntil = performance.now() + 600;
      subtract(team);
    }, LONG_PRESS_MS);
  });

  root.addEventListener('pointermove', (event) => {
    if (!pressOrigin || event.pointerId !== pressPointer) return;

    const distance = Math.hypot(event.clientX - pressOrigin.x, event.clientY - pressOrigin.y);
    if (distance > 10) cancelLongPress();
  });

  window.addEventListener('pointerup', cancelLongPress);
  window.addEventListener('pointercancel', cancelLongPress);

  root.addEventListener('contextmenu', (event) => {
    if ((event.target as HTMLElement).closest('[data-team]')) event.preventDefault();
  });

  root.addEventListener('click', (event) => {
    const guard = event as MouseEvent & { trucoHandled?: boolean };
    if (guard.trucoHandled) return;
    guard.trucoHandled = true;

    const target = event.target as HTMLElement;

    const column = target.closest<HTMLButtonElement>('[data-team]');
    if (column) {
      const team: TrucoTeam = Number(column.dataset.team) === 1 ? 1 : 0;

      if (suppressTeam === team && performance.now() < suppressUntil) {
        suppressTeam = null;
        return;
      }

      if (!column.disabled) add(team);
      return;
    }

    if (target.closest('[data-new-game]')) {
      state = resetTruco(state);
      commit();
      return;
    }

    if (target.closest('[data-undo]')) {
      state = undoPoints(state);
      commit();
      return;
    }

    if (target.closest('[data-settings-open]')) {
      settings?.showModal();
      return;
    }

    if (target.closest('[data-settings-close]')) {
      settings?.close();
      return;
    }

    const targetButton = target.closest<HTMLButtonElement>('[data-target]');
    if (targetButton) {
      const value = Number(targetButton.dataset.target);
      if (!isTrucoTarget(value)) return;
      state = setTarget(state, value);
      commit();
      settings?.close();
      return;
    }

    const extraButton = target.closest<HTMLButtonElement>('[data-extra]');
    if (extraButton) {
      const points = Number(extraInput?.value);
      if (!Number.isInteger(points) || points < 1 || points > 30) return;

      state = addPoints(state, Number(extraButton.dataset.extra) === 1 ? 1 : 0, points);
      if (extraInput) extraInput.value = '';
      commit();
      settings?.close();
      return;
    }

    if (target.closest('[data-reset]')) {
      if (!window.confirm(copy.resetConfirm)) return;
      state = resetTruco(state);
      commit();
      settings?.close();
    }
  });

  settings?.addEventListener('click', (event) => {
    if (event.target === settings) settings.close();
  });

  document.addEventListener('keydown', (event) => {
    const guard = event as KeyboardEvent & { trucoHandled?: boolean };
    if (guard.trucoHandled) return;
    guard.trucoHandled = true;

    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.repeat) return;
    if (settings?.open) return;

    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable)
    ) {
      return;
    }

    if (event.key === '1') {
      event.preventDefault();
      add(0);
      return;
    }

    if (event.key === '2') {
      event.preventDefault();
      add(1);
      return;
    }

    if (event.key.toLowerCase() === 'u') {
      event.preventDefault();
      state = undoPoints(state);
      commit();
    }
  });

  window.addEventListener('popstate', () => {
    const target = readUrlState({ to: 'number' }).to;
    if (isTrucoTarget(target) && target !== state.target) {
      state = setTarget(state, target);
      commit();
    }
  });

  commit();
}

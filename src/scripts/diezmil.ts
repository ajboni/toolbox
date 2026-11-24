import {
  DIEZMIL_MAX_PLAYERS,
  DIEZMIL_MIN_PLAYERS,
  DIEZMIL_STORAGE_KEY,
  activePlayer,
  addPlayer,
  addTurnPoints,
  bankTurn,
  bustTurn,
  canBank,
  createDiezmil,
  isDiezmilTarget,
  isFinished,
  removePlayer,
  resetDiezmil,
  sanitizeDiezmil,
  setOpening,
  setTarget,
  winnerOf,
  type DiezmilState,
} from '../lib/diezmil';
import { readStoredJson, writeStoredJson } from '../lib/persistedState';
import { readUrlState, writeUrlState } from '../lib/urlState';

interface Copy {
  player: string;
  unopened: string;
  turn: string;
  winner: string;
  resetConfirm: string;
}

const root = document.querySelector<HTMLElement>('[data-diezmil]');

if (root) {
  const copyScript = document.querySelector<HTMLScriptElement>('[data-diezmil-copy]');
  const copy: Copy = copyScript?.textContent
    ? JSON.parse(copyScript.textContent)
    : {
        player: 'Player',
        unopened: 'Not opened',
        turn: 'Turn',
        winner: 'Winner',
        resetConfirm: 'Start a new game?',
      };

  const locale = root.dataset.locale === 'es' ? 'es' : 'en';
  const numbers = new Intl.NumberFormat(locale === 'es' ? 'es' : 'en', {
    useGrouping: 'always',
  });

  const playersBox = root.querySelector<HTMLElement>('[data-players]');
  const playerCount = root.querySelector<HTMLElement>('[data-player-count]');
  const addButton = root.querySelector<HTMLButtonElement>('[data-add-player]');
  const removeButton = root.querySelector<HTMLButtonElement>('[data-remove-player]');
  const resetButton = root.querySelector<HTMLButtonElement>('[data-reset]');
  const targetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-target]'));
  const openingToggle = root.querySelector<HTMLInputElement>('[data-opening]');
  const activeName = root.querySelector<HTMLElement>('[data-active-name]');
  const turnTotal = root.querySelector<HTMLElement>('[data-turn-total]');
  const pointsInput = root.querySelector<HTMLInputElement>('[data-points-input]');
  const addForm = root.querySelector<HTMLFormElement>('[data-add-form]');
  const addPointsButton = root.querySelector<HTMLButtonElement>('[data-add]');
  const bankButton = root.querySelector<HTMLButtonElement>('[data-bank]');
  const bustButton = root.querySelector<HTMLButtonElement>('[data-bust]');
  const openHint = root.querySelector<HTMLElement>('[data-open-hint]');
  const winnerBanner = root.querySelector<HTMLElement>('[data-winner]');

  const stored = readStoredJson<DiezmilState>(DIEZMIL_STORAGE_KEY, sanitizeDiezmil, 'local');
  let state: DiezmilState = stored ?? createDiezmil();

  const urlState = readUrlState({ to: 'number', open: 'number' });
  if (isDiezmilTarget(urlState.to)) state = setTarget(state, urlState.to);
  if (urlState.open === 0) state = setOpening(state, false);
  if (urlState.open === 1) state = setOpening(state, true);

  const escape = (value: string): string =>
    value.replace(/[&<>"']/g, (char) => {
      const replacements: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return replacements[char] ?? char;
    });

  function persist(): void {
    writeStoredJson(DIEZMIL_STORAGE_KEY, state, 'local');
    writeUrlState(
      { to: 'number', open: 'number' },
      { to: state.target, open: state.opening ? 1 : 0 },
      { defaults: { to: 10000, open: 1 } },
    );
  }

  function render(): void {
    const player = activePlayer(state);

    if (playersBox) {
      playersBox.innerHTML = state.players
        .map((item, index) => {
          const active = index === state.active;
          const cardClass = active
            ? 'border-lime-400 bg-lime-50/60 dark:border-lime-700 dark:bg-lime-950/30'
            : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/60';

          return `
            <div data-player-card="${index}" class="rounded-xl border p-3 transition ${cardClass}">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400">${escape(copy.player)} ${index + 1}</span>
                ${
                  item.opened || !state.opening
                    ? ''
                    : `<span class="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">${escape(copy.unopened)}</span>`
                }
              </div>
              <p class="mt-1 text-2xl font-bold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-100">${numbers.format(item.total)}</p>
              ${
                active
                  ? `<p class="text-[11px] text-zinc-500 dark:text-zinc-400">${escape(copy.turn)}: ${numbers.format(item.turn)}</p>`
                  : ''
              }
            </div>`;
        })
        .join('');
    }

    if (activeName) activeName.textContent = `${copy.player} ${state.active + 1}`;
    if (turnTotal) turnTotal.textContent = numbers.format(player?.turn ?? 0);

    const finished = isFinished(state);
    if (bankButton) bankButton.disabled = !canBank(state);
    if (bustButton) bustButton.disabled = finished;
    if (pointsInput) pointsInput.disabled = finished;
    if (addPointsButton) addPointsButton.disabled = finished;
    if (addForm) addForm.classList.toggle('opacity-60', finished);

    if (openHint) {
      const blocked =
        state.opening && player !== undefined && !player.opened && player.turn < 1000;
      openHint.hidden = !blocked;
    }

    if (openingToggle) openingToggle.checked = state.opening;

    targetButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.target) === state.target));
    });

    if (playerCount) playerCount.textContent = String(state.players.length);
    if (addButton) addButton.disabled = state.players.length >= DIEZMIL_MAX_PLAYERS;
    if (removeButton) removeButton.disabled = state.players.length <= DIEZMIL_MIN_PLAYERS;

    const winner = winnerOf(state);
    if (winnerBanner) {
      winnerBanner.hidden = winner === null;
      if (winner !== null) {
        winnerBanner.textContent = `${copy.winner}: ${copy.player} ${winner + 1}`;
      }
    }
  }

  function commit(): void {
    persist();
    render();
  }

  addForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const points = Number(pointsInput?.value);
    if (!Number.isInteger(points) || points < 0) return;

    state = addTurnPoints(state, points);
    if (pointsInput) pointsInput.value = '';
    commit();
  });

  bankButton?.addEventListener('click', () => {
    state = bankTurn(state);
    commit();
  });

  bustButton?.addEventListener('click', () => {
    state = bustTurn(state);
    commit();
  });

  targetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = Number(button.dataset.target);
      if (!isDiezmilTarget(value)) return;
      state = setTarget(state, value);
      commit();
    });
  });

  openingToggle?.addEventListener('change', () => {
    state = setOpening(state, openingToggle.checked);
    commit();
  });

  addButton?.addEventListener('click', () => {
    state = addPlayer(state);
    commit();
  });

  removeButton?.addEventListener('click', () => {
    state = removePlayer(state);
    commit();
  });

  resetButton?.addEventListener('click', () => {
    if (!window.confirm(copy.resetConfirm)) return;
    state = resetDiezmil(state);
    commit();
  });

  window.addEventListener('popstate', () => {
    const next = readUrlState({ to: 'number', open: 'number' });
    if (isDiezmilTarget(next.to) && next.to !== state.target) {
      state = setTarget(state, next.to);
    }
    if (next.open === 0 || next.open === 1) {
      state = setOpening(state, next.open === 1);
    }
    commit();
  });

  commit();
}

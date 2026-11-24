import {
  GENERALA_MAX_PLAYERS,
  GENERALA_MIN_PLAYERS,
  GENERALA_ROWS,
  GENERALA_STORAGE_KEY,
  addPlayer,
  clearSheet,
  createGenerala,
  isGeneralaRow,
  leaderIndex,
  maxFor,
  removePlayer,
  sanitizeGenerala,
  scoreRange,
  setScore,
  totalFor,
  type GeneralaRow,
  type GeneralaState,
} from '../lib/generala';
import { readStoredJson, writeStoredJson } from '../lib/persistedState';

interface Copy {
  player: string;
  max: string;
  total: string;
  category: string;
  leader: string;
  clearConfirm: string;
  addPlayer: string;
  removePlayer: string;
  rowLabels: Record<GeneralaRow, string>;
}

const root = document.querySelector<HTMLElement>('[data-generala]');

if (root) {
  const copyScript = document.querySelector<HTMLScriptElement>('[data-generala-copy]');
  const copy: Copy = copyScript?.textContent
    ? JSON.parse(copyScript.textContent)
    : {
        player: 'Player',
        max: 'max',
        total: 'Total',
        category: 'Category',
        leader: 'Leading',
        clearConfirm: 'Clear every score?',
        addPlayer: 'Add player',
        removePlayer: 'Remove player',
        rowLabels: {
          '1': '1',
          '2': '2',
          '3': '3',
          '4': '4',
          '5': '5',
          '6': '6',
          escalera: 'Escalera',
          full: 'Full',
          poker: 'Poker',
          generala: 'Generala',
          doble: 'Generala doble',
        },
      };

  const sheet = root.querySelector<HTMLElement>('[data-sheet]');
  const playerCount = root.querySelector<HTMLElement>('[data-player-count]');
  const addButton = root.querySelector<HTMLButtonElement>('[data-add-player]');
  const removeButton = root.querySelector<HTMLButtonElement>('[data-remove-player]');
  const clearButton = root.querySelector<HTMLButtonElement>('[data-clear]');

  const stored = readStoredJson<GeneralaState>(GENERALA_STORAGE_KEY, sanitizeGenerala, 'local');
  let state: GeneralaState = stored ?? createGenerala();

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
    writeStoredJson(GENERALA_STORAGE_KEY, state, 'local');
  }

  function rangeLabel(row: GeneralaRow): string {
    const [base, max] = scoreRange(row);
    return base === max ? `${max}` : `${base}/${max}`;
  }

  function render(): void {
    if (!sheet) return;

    const leader = leaderIndex(state);

    const headers = state.players
      .map(
        (player, index) => `
          <th scope="col" class="min-w-20 border-b border-zinc-200 px-1.5 pb-2 text-center align-bottom dark:border-zinc-800">
            <span class="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">${escape(copy.player)} ${index + 1}</span>
            <span data-total="${index}" class="block text-lg font-bold tabular-nums text-zinc-900 dark:text-zinc-100">${totalFor(player)}</span>
            <span data-leader="${index}" class="block text-[10px] font-semibold uppercase tracking-wide text-lime-700 dark:text-lime-400" ${leader === index ? '' : 'hidden'}>${escape(copy.leader)}</span>
          </th>`,
      )
      .join('');

    const rows = GENERALA_ROWS.map((row) => {
      const max = maxFor(row);

      const cells = state.players
        .map((player, index) => {
          const value = player.scores[row];
          return `
            <td class="border-b border-zinc-100 px-0.5 py-0.5 text-center dark:border-zinc-800/60">
              <input
                data-score
                data-player="${index}"
                data-row="${row}"
                type="number"
                inputmode="numeric"
                min="0"
                max="${max}"
                step="1"
                value="${value ?? ''}"
                placeholder="–"
                aria-label="${escape(copy.player)} ${index + 1}: ${escape(copy.rowLabels[row])}"
                class="w-full min-w-16 rounded-md border border-transparent bg-transparent px-1 py-1 text-center text-sm tabular-nums text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
              />
            </td>`;
        })
        .join('');

      return `
        <tr>
          <th scope="row" class="sticky left-0 z-10 border-b border-zinc-100 bg-zinc-50 py-1 pl-2 pr-2 text-left text-xs font-medium text-zinc-700 dark:border-zinc-800/60 dark:bg-zinc-900 dark:text-zinc-300">
            ${escape(copy.rowLabels[row])}
            <span class="ml-1 text-[10px] font-normal text-zinc-400 dark:text-zinc-500">${escape(copy.max)} ${rangeLabel(row)}</span>
          </th>
          ${cells}
        </tr>`;
    }).join('');

    sheet.innerHTML = `
      <table class="w-full border-separate border-spacing-0 text-sm">
        <caption class="sr-only">${escape(copy.category)}</caption>
        <thead>
          <tr>
            <th scope="col" class="sticky left-0 z-10 border-b border-zinc-200 bg-zinc-50 pb-2 pl-2 pr-2 text-left text-[11px] font-medium uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              ${escape(copy.category)}
            </th>
            ${headers}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;

    updateControls();
  }

  function updateTotals(): void {
    if (!sheet) return;

    const leader = leaderIndex(state);

    state.players.forEach((player, index) => {
      const total = sheet.querySelector<HTMLElement>(`[data-total="${index}"]`);
      if (total) total.textContent = String(totalFor(player));

      const badge = sheet.querySelector<HTMLElement>(`[data-leader="${index}"]`);
      if (badge) badge.hidden = leader !== index;
    });
  }

  function updateControls(): void {
    if (playerCount) playerCount.textContent = String(state.players.length);
    if (addButton) addButton.disabled = state.players.length >= GENERALA_MAX_PLAYERS;
    if (removeButton) removeButton.disabled = state.players.length <= GENERALA_MIN_PLAYERS;
  }

  function commit(): void {
    persist();
    render();
  }

  function applyInput(input: HTMLInputElement): void {
    const player = Number(input.dataset.player);
    const row = input.dataset.row;

    if (!isGeneralaRow(row) || !Number.isInteger(player)) return;

    const raw = input.value.trim();
    const value = raw === '' ? null : Number(raw);

    if (value !== null && !Number.isFinite(value)) return;

    state = setScore(state, player, row, value);
    persist();
    updateTotals();
  }

  sheet?.addEventListener('input', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>('[data-score]');
    if (input) applyInput(input);
  });

  sheet?.addEventListener('change', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>('[data-score]');
    if (!input) return;

    applyInput(input);

    const row = input.dataset.row;
    if (!isGeneralaRow(row)) return;

    const max = maxFor(row);
    const stored = state.players[Number(input.dataset.player)]?.scores[row];

    if (stored === undefined) {
      input.value = '';
    } else if (input.value !== '' && Number(input.value) > max) {
      input.value = String(stored);
    }
  });

  sheet?.addEventListener(
    'wheel',
    (event) => {
      const input = (event.target as HTMLElement).closest<HTMLInputElement>('[data-score]');
      if (input && document.activeElement === input) input.blur();
    },
    { passive: true },
  );

  addButton?.addEventListener('click', () => {
    state = addPlayer(state);
    commit();
  });

  removeButton?.addEventListener('click', () => {
    state = removePlayer(state);
    commit();
  });

  clearButton?.addEventListener('click', () => {
    if (!window.confirm(copy.clearConfirm)) return;
    state = clearSheet(state);
    commit();
  });

  commit();
}

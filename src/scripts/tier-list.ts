import {
  MAX_ITEMS,
  MAX_ITEM_LENGTH,
  MAX_LABEL_LENGTH,
  MAX_TIERS,
  TIER_COLORS,
  TIER_COLOR_HEX,
  addEntries,
  addTier,
  boardToText,
  createBoard,
  deserializeBoard,
  emptyBoard,
  moveItem,
  moveTier,
  parseBackup,
  parseEntries,
  removeItem,
  removeTier,
  renameTier,
  serializeBackup,
  serializeBoard,
  setTierColor,
  textColorFor,
  textColorForHex,
  totalItems,
  updateItemText,
  type Board,
  type Tier,
  type TierColor,
} from '../lib/tierList';
import { TIER_LIST_WIDGET } from '../data/pages/tierList';
import { readStoredJson, writeStoredJson } from '../lib/persistedState';
import { DEFAULT_LOCALE, isLocale, ui } from '../lib/i18n';
import { downloadBlob } from './download';
import { flash } from './ui';

const STORAGE_KEY = 'tier-list:board';
const HISTORY_LIMIT = 60;
const EXPORT_PIXEL_BUDGET = 16_000_000;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = TIER_LIST_WIDGET[locale];
const labels = ui(locale);

const iconButton =
  'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100';
const chipClass =
  'group inline-flex max-w-full items-center gap-0.5 rounded-lg border border-zinc-200 bg-white py-1 pl-1 pr-1.5 text-sm text-zinc-800 shadow-sm transition dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100';

interface DragState {
  id: string;
  pointerId: number;
  ghost: HTMLElement;
  source: HTMLElement;
  offsetX: number;
  offsetY: number;
  startX: number;
  startY: number;
  moved: boolean;
  targetRow: HTMLElement | null;
  dropIndex: number;
}

function initRoot(root: HTMLElement): void {
  const must = <T extends Element>(selector: string): T => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`Missing ${selector}`);
    return element;
  };

  const undoButton = must<HTMLButtonElement>('[data-undo]');
  const redoButton = must<HTMLButtonElement>('[data-redo]');
  const addToggle = must<HTMLButtonElement>('[data-add-toggle]');
  const addPanel = must<HTMLElement>('[data-add-panel]');
  const textarea = must<HTMLTextAreaElement>('[data-entries]');
  const dedupeBox = must<HTMLInputElement>('[data-dedupe]');
  const entryCount = must<HTMLElement>('[data-entry-count]');
  const addSubmit = must<HTMLButtonElement>('[data-add-submit]');
  const addClose = must<HTMLButtonElement>('[data-add-close]');
  const exampleButton = must<HTMLButtonElement>('[data-example]');
  const boardEl = must<HTMLElement>('[data-board]');
  const poolItems = must<HTMLElement>('[data-drop="pool"] [data-items]');
  const poolCount = must<HTMLElement>('[data-pool-count]');
  const tierRows = must<HTMLElement>('[data-tier-rows]');
  const emptyState = must<HTMLElement>('[data-empty]');
  const announceEl = must<HTMLElement>('[data-announce]');
  const errorEl = must<HTMLElement>('[data-error]');
  const resetButton = must<HTMLButtonElement>('[data-reset]');
  const exportToggle = must<HTMLButtonElement>('[data-export-toggle]');
  const exportPanel = must<HTMLElement>('[data-export-panel]');
  const exportPngLight = must<HTMLButtonElement>('[data-export-png="light"]');
  const exportPngDark = must<HTMLButtonElement>('[data-export-png="dark"]');
  const exportText = must<HTMLButtonElement>('[data-export-text]');
  const exportBackup = must<HTMLButtonElement>('[data-export-backup]');
  const importButton = must<HTMLButtonElement>('[data-import-backup]');
  const importInput = must<HTMLInputElement>('[data-import-input]');
  const tiersOpen = must<HTMLButtonElement>('[data-tiers-open]');
  const dialog = must<HTMLDialogElement>('[data-tiers-dialog]');
  const tierEditor = must<HTMLElement>('[data-tier-editor]');
  const addTierButton = must<HTMLButtonElement>('[data-add-tier]');
  const tierError = must<HTMLElement>('[data-tier-error]');
  const tiersClose = must<HTMLButtonElement>('[data-tiers-close]');
  const tiersDone = must<HTMLButtonElement>('[data-tiers-done]');

  const stored = readStoredJson(STORAGE_KEY, deserializeBoard);
  let board: Board = stored ?? createBoard([]);
  const history: Board[] = [];
  const future: Board[] = [];

  let selectedId: string | null = null;
  let editingId: string | null = null;
  let focusEditId: string | null = null;
  let suppressEditBlur = false;
  let saveTimer: number | undefined;
  let announceTimer: number | undefined;
  let errorTimer: number | undefined;
  let drag: DragState | null = null;
  let labelBaseline: Board | null = null;

  function announce(message: string): void {
    window.clearTimeout(announceTimer);
    announceEl.textContent = '';
    announceTimer = window.setTimeout(() => {
      announceEl.textContent = message;
    }, 40);
  }

  function showError(message: string): void {
    window.clearTimeout(errorTimer);
    errorEl.textContent = message;
    errorEl.hidden = false;
    errorTimer = window.setTimeout(() => {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }, 6000);
  }

  function persist(immediate = false): void {
    window.clearTimeout(saveTimer);
    if (immediate) {
      writeStoredJson(STORAGE_KEY, serializeBoard(board));
      return;
    }
    saveTimer = window.setTimeout(() => {
      writeStoredJson(STORAGE_KEY, serializeBoard(board));
    }, 150);
  }

  function updateHistoryButtons(): void {
    undoButton.disabled = history.length === 0;
    redoButton.disabled = future.length === 0;
  }

  function pushHistory(previous: Board): void {
    history.push(previous);
    if (history.length > HISTORY_LIMIT) history.shift();
    future.length = 0;
    updateHistoryButtons();
  }

  function commit(next: Board, message?: string): void {
    if (next === board) return;
    pushHistory(board);
    board = next;
    render();
    persist(true);
    if (message) announce(message);
  }

  function undo(): void {
    const previous = history.pop();
    if (!previous) return;
    future.push(board);
    board = previous;
    render();
    persist(true);
    updateHistoryButtons();
    announce(copy.undo);
  }

  function redo(): void {
    const next = future.pop();
    if (!next) return;
    history.push(board);
    board = next;
    render();
    persist(true);
    updateHistoryButtons();
    announce(copy.redo);
  }

  function createButton(
    label: string,
    className: string,
    data: Record<string, string> = {},
  ): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    button.title = label;
    for (const [name, value] of Object.entries(data)) button.dataset[name] = value;
    return button;
  }

  function itemChip(id: string): HTMLElement {
    const text = board.items[id] ?? '';
    const chip = document.createElement('div');
    chip.dataset.itemId = id;
    chip.className = chipClass;
    if (selectedId === id) {
      chip.classList.add('ring-2', 'ring-sky-500', 'ring-offset-1', 'dark:ring-offset-zinc-900');
    }

    const grip = createButton(
      copy.dragItem(text),
      'cursor-grab touch-none rounded px-1 text-zinc-400 transition hover:text-zinc-700 active:cursor-grabbing dark:text-zinc-500 dark:hover:text-zinc-200',
      { grip: '' },
    );
    grip.textContent = '⠿';
    grip.tabIndex = -1;
    grip.setAttribute('aria-hidden', 'true');

    if (editingId === id) {
      const input = document.createElement('input');
      input.type = 'text';
      input.value = text;
      input.maxLength = MAX_ITEM_LENGTH;
      input.dataset.editInput = '';
      input.setAttribute('aria-label', copy.itemInput);
      input.className =
        'w-40 min-w-0 rounded border border-zinc-300 bg-white px-1 py-0.5 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100';

      const save = createButton(
        copy.save,
        'rounded px-1 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40',
        { editSave: '' },
      );
      save.textContent = '✓';
      const cancel = createButton(
        copy.cancel,
        'rounded px-1 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700',
        { editCancel: '' },
      );
      cancel.textContent = '✕';

      chip.append(grip, input, save, cancel);
    } else {
      const select = createButton(
        copy.selectItem(text),
        'max-w-[16rem] whitespace-normal break-words px-1 text-left',
        { select: '' },
      );
      select.textContent = text;
      select.setAttribute('aria-pressed', selectedId === id ? 'true' : 'false');

      const compactIcon =
        'rounded px-0.5 text-zinc-400 opacity-100 transition hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100';
      const edit = createButton(copy.editItem(text), compactIcon, { edit: '' });
      edit.textContent = '✎';
      const remove = createButton(copy.deleteItem(text), compactIcon, {
        remove: '',
      });
      remove.textContent = '×';

      chip.append(grip, select, edit, remove);
    }

    return chip;
  }

  function tierRow(tier: Tier): HTMLElement {
    const row = document.createElement('div');
    row.dataset.drop = 'tier';
    row.dataset.tierId = tier.id;
    row.className =
      'flex min-h-[64px] overflow-hidden rounded-xl border border-zinc-200 bg-white ring-2 ring-transparent transition dark:border-zinc-800 dark:bg-zinc-900';

    const label = document.createElement('button');
    label.type = 'button';
    label.dataset.placeTier = tier.id;
    label.className =
      'flex w-20 shrink-0 flex-col items-center justify-center gap-1 px-1 py-2 text-center transition hover:brightness-95 sm:w-24';
    label.style.backgroundColor = TIER_COLOR_HEX[tier.color];
    label.style.color = textColorFor(tier.color);
    label.setAttribute('aria-label', copy.placeInTier(tier.label));

    const name = document.createElement('span');
    name.className = 'max-w-full break-words text-xl font-black leading-tight sm:text-2xl';
    name.textContent = tier.label;
    const count = document.createElement('span');
    count.className = 'text-[11px] font-semibold';
    count.textContent = String(tier.items.length);
    label.append(name, count);

    const items = document.createElement('div');
    items.dataset.items = '';
    items.className = 'flex min-h-[64px] flex-1 flex-wrap content-start gap-2 p-2';
    for (const id of tier.items) items.append(itemChip(id));

    row.append(label, items);
    return row;
  }

  function renderBoard(): void {
    if (selectedId && !(selectedId in board.items)) selectedId = null;
    if (editingId && !(editingId in board.items)) editingId = null;

    poolCount.textContent = String(board.pool.length);
    poolItems.replaceChildren(...board.pool.map(itemChip));
    tierRows.replaceChildren(...board.tiers.map(tierRow));
    emptyState.hidden = totalItems(board) > 0;
    addSubmit.textContent = totalItems(board) === 0 ? copy.createBoard : copy.addToBoard;

    if (focusEditId) {
      const id = focusEditId;
      focusEditId = null;
      const input = root.querySelector<HTMLInputElement>(
        `[data-item-id="${id}"] [data-edit-input]`,
      );
      input?.focus();
      input?.select();
    }
  }

  function renderEditor(): void {
    const rows = board.tiers.map((tier, index) => {
      const row = document.createElement('div');
      row.className =
        'flex items-center gap-2 rounded-lg border border-zinc-200 p-2 dark:border-zinc-700';

      const moveWrap = document.createElement('div');
      moveWrap.className = 'flex shrink-0 flex-col';
      const up = createButton(copy.moveTierUp, iconButton, {
        moveTier: '-1',
        tierId: tier.id,
      });
      up.textContent = '▲';
      up.style.fontSize = '10px';
      up.disabled = index === 0;
      const down = createButton(copy.moveTierDown, iconButton, {
        moveTier: '1',
        tierId: tier.id,
      });
      down.textContent = '▼';
      down.style.fontSize = '10px';
      down.disabled = index === board.tiers.length - 1;
      moveWrap.append(up, down);

      const swatch = document.createElement('span');
      swatch.className = 'h-5 w-5 shrink-0 rounded-full border border-black/10';
      swatch.style.backgroundColor = TIER_COLOR_HEX[tier.color];

      const input = document.createElement('input');
      input.type = 'text';
      input.value = tier.label;
      input.maxLength = MAX_LABEL_LENGTH;
      input.dataset.tierLabel = tier.id;
      input.setAttribute('aria-label', copy.tierName);
      input.className =
        'min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100';

      const select = document.createElement('select');
      select.dataset.tierColor = tier.id;
      select.setAttribute('aria-label', copy.tierColor);
      select.className =
        'w-24 rounded-lg border border-zinc-300 bg-white px-1 py-1 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100';
      for (const color of TIER_COLORS) {
        const option = document.createElement('option');
        option.value = color;
        option.textContent = copy.colorNames[color];
        option.selected = color === tier.color;
        select.append(option);
      }

      const remove = createButton(copy.removeTier, iconButton, {
        removeTier: tier.id,
      });
      remove.textContent = '✕';
      remove.disabled = board.tiers.length <= 1;
      if (remove.disabled) remove.title = copy.lastTier;

      row.append(moveWrap, swatch, input, select, remove);
      return row;
    });

    tierEditor.replaceChildren(...rows);
    addTierButton.disabled = board.tiers.length >= MAX_TIERS;
    tierError.hidden = board.tiers.length > 1;
  }

  function render(): void {
    renderBoard();
    updateHistoryButtons();
    if (dialog.open) renderEditor();
  }

  function setAddPanel(open: boolean, focus = false): void {
    addPanel.hidden = !open;
    addToggle.setAttribute('aria-expanded', String(open));
    if (open && focus) textarea.focus();
  }

  function entryTotal(): number {
    return parseEntries(textarea.value, {
      dedupe: dedupeBox.checked,
      limit: MAX_ITEMS + 1,
    }).length;
  }

  function updateEntryCount(): void {
    const total = entryTotal();
    const shown = Math.min(total, MAX_ITEMS);
    entryCount.textContent = `${copy.entriesCount(shown)}${total > MAX_ITEMS ? '+' : ''}`;
    addSubmit.disabled = total === 0;
  }

  function syncTierError(): void {
    if (!dialog.open) return;
    tierError.hidden = board.tiers.length > 1;
  }

  function focusItem(id: string): void {
    const target = root.querySelector<HTMLElement>(
      `[data-item-id="${id}"] [data-select]`,
    );
    target?.focus();
  }

  function selectItem(id: string): void {
    if (!(id in board.items)) return;
    selectedId = selectedId === id ? null : id;
    renderBoard();
    if (selectedId) {
      announce(copy.selected(board.items[id] ?? ''));
      focusItem(id);
    } else {
      announce(copy.deselected);
    }
  }

  function placeSelected(tierId: string | null): void {
    if (!selectedId) return;
    const id = selectedId;
    const text = board.items[id] ?? '';
    const tier = tierId ? board.tiers.find((entry) => entry.id === tierId) : undefined;
    if (tierId && !tier) return;

    const next = moveItem(board, id, tierId);
    if (next === board) return;

    pushHistory(board);
    board = next;
    render();
    persist(true);
    announce(tier ? copy.moved(text, tier.label) : copy.movedToPool(text));
    focusItem(id);
  }

  function startEdit(id: string): void {
    editingId = id;
    selectedId = null;
    focusEditId = id;
    renderBoard();
  }

  function finishEdit(save: boolean): void {
    if (!editingId) return;
    const id = editingId;
    const input = root.querySelector<HTMLInputElement>('[data-edit-input]');
    const value = input?.value ?? '';
    editingId = null;

    if (save) {
      const next = updateItemText(board, id, value);
      if (next !== board) {
        commit(next);
        focusItem(id);
        return;
      }
    }
    renderBoard();
    focusItem(id);
  }

  function addFromText(): void {
    const requested = entryTotal();
    const entries = parseEntries(textarea.value, { dedupe: dedupeBox.checked });
    if (entries.length === 0) {
      showError(copy.emptyInput);
      return;
    }

    const before = totalItems(board);
    const next = addEntries(board, entries);
    const added = totalItems(next) - before;

    if (added === 0) {
      showError(copy.entriesLimit(MAX_ITEMS));
      return;
    }

    const firstNew = Object.keys(next.items).find((id) => !(id in board.items));
    const message = copy.added(added);
    pushHistory(board);
    board = next;
    render();
    persist(true);

    textarea.value = '';
    updateEntryCount();
    setAddPanel(false);
    if (firstNew) focusItem(firstNew);
    else addToggle.focus();
    announce(message);
    if (before + requested > MAX_ITEMS) showError(copy.entriesLimit(MAX_ITEMS));
  }

  function setExportOpen(open: boolean): void {
    exportPanel.hidden = !open;
    exportToggle.setAttribute('aria-expanded', String(open));
    if (!open && exportPanel.contains(document.activeElement)) exportToggle.focus();
  }

  function dragStart(event: PointerEvent): void {
    if (event.button !== 0) return;
    const grip = (event.target as HTMLElement).closest<HTMLElement>('[data-grip]');
    if (!grip) return;
    const chip = grip.closest<HTMLElement>('[data-item-id]');
    const id = chip?.dataset.itemId;
    if (!chip || !id) return;

    event.preventDefault();
    const rect = chip.getBoundingClientRect();
    const ghost = chip.cloneNode(true) as HTMLElement;
    ghost.dataset.dragGhost = '';
    ghost.className = `${chip.className} fixed z-50 cursor-grabbing opacity-90 shadow-xl`;
    ghost.style.width = `${rect.width}px`;
    ghost.style.left = `${rect.left}px`;
    ghost.style.top = `${rect.top}px`;
    ghost.style.margin = '0';
    ghost.inert = true;
    ghost.setAttribute('aria-hidden', 'true');
    document.body.append(ghost);
    chip.classList.add('opacity-40');

    drag = {
      id,
      pointerId: event.pointerId,
      ghost,
      source: chip,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      targetRow: null,
      dropIndex: 0,
    };

    document.body.classList.add('select-none');
    document.addEventListener('pointermove', dragMove);
    document.addEventListener('pointerup', dragEnd);
    document.addEventListener('pointercancel', dragEnd);
  }

  function dragMove(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (
      !drag.moved &&
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 3
    ) {
      drag.moved = true;
    }

    drag.ghost.style.left = `${event.clientX - drag.offsetX}px`;
    drag.ghost.style.top = `${event.clientY - drag.offsetY}px`;

    drag.ghost.style.display = 'none';
    const under = document.elementFromPoint(event.clientX, event.clientY);
    drag.ghost.style.display = '';

    const row = under?.closest<HTMLElement>('[data-drop]') ?? null;
    if (drag.targetRow && drag.targetRow !== row) {
      drag.targetRow.classList.remove(
        'ring-sky-400',
        'ring-offset-1',
        'dark:ring-offset-zinc-950',
      );
    }
    drag.targetRow = row;

    if (row) {
      row.classList.add(
        'ring-sky-400',
        'ring-offset-1',
        'dark:ring-offset-zinc-950',
      );
      const items = row.querySelector<HTMLElement>('[data-items]');
      if (items) {
        const chips = [...items.querySelectorAll<HTMLElement>('[data-item-id]')].filter(
          (chip) => chip.dataset.itemId !== drag?.id,
        );
        const rects = chips.map((chip) => chip.getBoundingClientRect());
        let index = 0;

        if (rects.length > 0) {
          let nearest = 0;
          let best = Number.POSITIVE_INFINITY;
          rects.forEach((rect, position) => {
            const dx =
              event.clientX < rect.left
                ? rect.left - event.clientX
                : event.clientX > rect.right
                  ? event.clientX - rect.right
                  : 0;
            const dy =
              event.clientY < rect.top
                ? rect.top - event.clientY
                : event.clientY > rect.bottom
                  ? event.clientY - rect.bottom
                  : 0;
            const distance = dx * dx + dy * dy;
            if (distance < best) {
              best = distance;
              nearest = position;
            }
          });

          const rect = rects[nearest];
          const after =
            event.clientY > rect.bottom ||
            (event.clientY >= rect.top &&
              event.clientY <= rect.bottom &&
              event.clientX > rect.left + rect.width / 2);
          index = after ? nearest + 1 : nearest;
        }

        drag.dropIndex = index;
      }
    }

    const margin = 80;
    if (event.clientY < margin) {
      window.scrollBy(0, -Math.min(16, (margin - event.clientY) / 4));
    } else if (event.clientY > window.innerHeight - margin) {
      window.scrollBy(
        0,
        Math.min(16, (event.clientY - (window.innerHeight - margin)) / 4),
      );
    }
  }

  function dragEnd(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const state = drag;
    drag = null;

    document.removeEventListener('pointermove', dragMove);
    document.removeEventListener('pointerup', dragEnd);
    document.removeEventListener('pointercancel', dragEnd);
    document.body.classList.remove('select-none');
    state.ghost.remove();
    state.source.classList.remove('opacity-40');
    state.targetRow?.classList.remove(
      'ring-sky-400',
      'ring-offset-1',
      'dark:ring-offset-zinc-950',
    );

    if (!state.moved || !state.targetRow) {
      if (!state.moved) selectItem(state.id);
      return;
    }

    const tierId = state.targetRow.dataset.tierId ?? null;
    const tier = tierId ? board.tiers.find((entry) => entry.id === tierId) : undefined;
    if (tierId && !tier) return;

    const text = board.items[state.id] ?? '';
    const next = moveItem(board, state.id, tierId, state.dropIndex);
    if (next === board) return;

    pushHistory(board);
    board = next;
    render();
    persist(true);
    announce(tier ? copy.moved(text, tier.label) : copy.movedToPool(text));
    focusItem(state.id);
  }

  async function copyRanking(button: HTMLButtonElement): Promise<void> {
    const text = boardToText(board, copy.unranked);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      await flash(button, labels.copied);
      announce(labels.copied);
    } catch {
      await flash(button, labels.copyFailed);
    }
  }

  async function exportImage(
    button: HTMLButtonElement,
    theme: ExportTheme,
  ): Promise<void> {
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    announce(copy.generating);
    try {
      const blob = await renderPng(board, copy.unranked, theme);
      if (!blob) throw new Error('No PNG');
      downloadBlob(`tier-list-${theme}.png`, blob);
    } catch {
      showError(copy.exportFailed);
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }

  // Events

  undoButton.addEventListener('click', undo);
  redoButton.addEventListener('click', redo);

  addToggle.addEventListener('click', () => {
    if (!addPanel.hidden) {
      const rect = addPanel.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!visible) {
        setAddPanel(true, true);
        return;
      }
    }
    setAddPanel(addPanel.hidden, true);
  });

  addClose.addEventListener('click', () => {
    setAddPanel(false);
    addToggle.focus();
  });

  textarea.addEventListener('input', updateEntryCount);
  dedupeBox.addEventListener('change', updateEntryCount);

  exampleButton.addEventListener('click', () => {
    textarea.value = copy.exampleEntries.join('\n');
    updateEntryCount();
    textarea.focus();
  });

  addSubmit.addEventListener('click', addFromText);
  textarea.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      addFromText();
    }
  });

  boardEl.addEventListener('pointerdown', (event) => {
    if ((event.target as HTMLElement).closest('[data-edit-cancel]')) {
      suppressEditBlur = true;
    }
    dragStart(event);
  });

  boardEl.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('[data-empty-add]')) {
      setAddPanel(true, true);
      return;
    }
    const save = target.closest<HTMLElement>('[data-edit-save]');
    if (save) {
      finishEdit(true);
      return;
    }
    const cancel = target.closest<HTMLElement>('[data-edit-cancel]');
    if (cancel) {
      suppressEditBlur = false;
      finishEdit(false);
      return;
    }
    const edit = target.closest<HTMLElement>('[data-edit]');
    if (edit) {
      const chip = edit.closest<HTMLElement>('[data-item-id]');
      if (chip?.dataset.itemId) startEdit(chip.dataset.itemId);
      return;
    }
    const remove = target.closest<HTMLElement>('[data-remove]');
    if (remove) {
      const chip = remove.closest<HTMLElement>('[data-item-id]');
      const id = chip?.dataset.itemId;
      if (!id) return;
      const text = board.items[id] ?? '';
      const next = removeItem(board, id);
      if (next !== board) commit(next, copy.deleted(text));
      return;
    }
    const select = target.closest<HTMLElement>('[data-select]');
    if (select) {
      const chip = select.closest<HTMLElement>('[data-item-id]');
      if (chip?.dataset.itemId) selectItem(chip.dataset.itemId);
      return;
    }
    const placeTier = target.closest<HTMLElement>('[data-place-tier]');
    if (placeTier) {
      placeSelected(placeTier.dataset.placeTier ?? null);
      return;
    }
    const placePool = target.closest<HTMLElement>('[data-place-pool]');
    if (placePool) placeSelected(null);
  });

  boardEl.addEventListener('focusout', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (!event.target.matches('[data-edit-input]')) return;
    if (suppressEditBlur) {
      suppressEditBlur = false;
      return;
    }
    finishEdit(true);
  });

  boardEl.addEventListener('keydown', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (!event.target.matches('[data-edit-input]')) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      finishEdit(true);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      finishEdit(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !exportPanel.hidden) {
      setExportOpen(false);
      return;
    }

    const target = event.target as HTMLElement | null;
    const typing =
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable);

    if (!typing && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      if (event.shiftKey) redo();
      else undo();
      return;
    }

    if (typing || dialog.open) return;

    if (event.key === 'Escape' && selectedId) {
      selectedId = null;
      renderBoard();
      announce(copy.deselected);
      return;
    }

    if (!selectedId) return;

    if (/^[1-9]$/.test(event.key)) {
      const tier = board.tiers[Number(event.key) - 1];
      if (!tier) return;
      event.preventDefault();
      placeSelected(tier.id);
    } else if (event.key === '0') {
      event.preventDefault();
      placeSelected(null);
    }
  });

  tiersOpen.addEventListener('click', () => {
    renderEditor();
    if (!dialog.open) dialog.showModal();
  });
  tiersClose.addEventListener('click', () => dialog.close());
  tiersDone.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  });

  dialog.addEventListener('focusin', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>(
      '[data-tier-label]',
    );
    if (!input) return;
    labelBaseline = board;
  });

  dialog.addEventListener('input', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>(
      '[data-tier-label]',
    );
    const tierId = input?.dataset.tierLabel;
    if (!input || !tierId) return;
    const previous = board;
    board = renameTier(board, tierId, input.value);
    if (board !== previous) {
      renderBoard();
      persist();
    }
  });

  dialog.addEventListener('change', (event) => {
    const input = (event.target as HTMLElement).closest<HTMLInputElement>(
      '[data-tier-label]',
    );
    if (!input) return;
    if (labelBaseline && labelBaseline !== board) {
      pushHistory(labelBaseline);
    }
    labelBaseline = board;
    const tierId = input.dataset.tierLabel;
    const tier = tierId ? board.tiers.find((entry) => entry.id === tierId) : undefined;
    if (tier) input.value = tier.label;
  });

  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const move = target.closest<HTMLElement>('[data-move-tier]');
    if (move) {
      const tierId = move.dataset.tierId;
      if (tierId) commit(moveTier(board, tierId, Number(move.dataset.moveTier)));
      return;
    }

    const remove = target.closest<HTMLElement>('[data-remove-tier]');
    if (remove) {
      const tierId = remove.dataset.removeTier;
      if (tierId) {
        commit(removeTier(board, tierId));
        syncTierError();
      }
    }
  });

  dialog.addEventListener('change', (event) => {
    const select = event.target as HTMLSelectElement;
    if (!(select instanceof HTMLSelectElement) || !select.dataset.tierColor) return;
    commit(setTierColor(board, select.dataset.tierColor, select.value as TierColor));
  });

  addTierButton.addEventListener('click', () => {
    const next = addTier(board);
    if (next === board) {
      syncTierError();
      return;
    }
    commit(next);
    syncTierError();
  });

  exportToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setExportOpen(exportPanel.hidden);
  });

  document.addEventListener('click', (event) => {
    if (exportPanel.hidden) return;
    const target = event.target as Node;
    if (exportPanel.contains(target) || exportToggle.contains(target)) return;
    setExportOpen(false);
  });

  exportPngLight.addEventListener('click', () => {
    setExportOpen(false);
    void exportImage(exportPngLight, 'light');
  });

  exportPngDark.addEventListener('click', () => {
    setExportOpen(false);
    void exportImage(exportPngDark, 'dark');
  });

  exportText.addEventListener('click', () => {
    setExportOpen(false);
    void copyRanking(exportText);
  });

  exportBackup.addEventListener('click', () => {
    setExportOpen(false);
    downloadBlob(
      'tier-list-backup.json',
      new Blob([serializeBackup(board)], { type: 'application/json' }),
    );
  });

  importButton.addEventListener('click', () => {
    setExportOpen(false);
    importInput.click();
  });

  importInput.addEventListener('change', () => {
    const file = importInput.files?.[0];
    importInput.value = '';
    if (!file) return;

    void file
      .text()
      .then((text) => {
        const imported = parseBackup(text);
        if (!imported) {
          showError(copy.importInvalid);
          return;
        }
        if (totalItems(board) > 0 && !window.confirm(copy.importConfirm)) return;
        commit(imported, copy.imported);
        setAddPanel(totalItems(board) === 0, totalItems(board) === 0);
      })
      .catch(() => {
        showError(copy.importInvalid);
      });
  });

  resetButton.addEventListener('click', () => {
    if (totalItems(board) === 0) return;
    if (!window.confirm(copy.resetConfirm)) return;
    selectedId = null;
    editingId = null;
    commit(emptyBoard(), copy.reset);
    setAddPanel(true, true);
  });

  render();
  updateEntryCount();
  setAddPanel(totalItems(board) === 0);
  if (stored) persist(true);
}

type ExportTheme = 'light' | 'dark';

interface ExportPalette {
  background: string;
  row: string;
  border: string;
  chip: string;
  chipBorder: string;
  text: string;
  unranked: string;
}

const EXPORT_PALETTES: Record<ExportTheme, ExportPalette> = {
  light: {
    background: '#ffffff',
    row: '#ffffff',
    border: '#e4e4e7',
    chip: '#f4f4f5',
    chipBorder: '#e4e4e7',
    text: '#18181b',
    unranked: '#e4e4e7',
  },
  dark: {
    background: '#09090b',
    row: '#18181b',
    border: '#3f3f46',
    chip: '#27272a',
    chipBorder: '#3f3f46',
    text: '#f4f4f5',
    unranked: '#3f3f46',
  },
};

interface ExportRow {
  label: string;
  color: string;
  textColor: string;
  items: string[];
  unranked: boolean;
}

interface ChipLine {
  text: string;
  width: number;
}

const EXPORT_WIDTH = 1000;
const EXPORT_PADDING = 24;
const EXPORT_LABEL_WIDTH = 150;
const EXPORT_GAP = 8;
const EXPORT_CHIP_HEIGHT = 34;
const EXPORT_CHIP_PADDING = 12;
const EXPORT_ROW_MIN = 64;
const EXPORT_FONT_CHIP =
  '500 15px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const EXPORT_FONT_LABEL =
  '800 24px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const EXPORT_FONT_LABEL_SMALL =
  '700 15px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const EXPORT_FONT_UNRANKED =
  '700 12px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string,
): string {
  ctx.font = font;
  if (ctx.measureText(text).width <= maxWidth) return text;

  let low = 0;
  let high = text.length;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    const candidate = `${text.slice(0, middle).trimEnd()}…`;
    if (ctx.measureText(candidate).width <= maxWidth) low = middle;
    else high = middle - 1;
  }
  return `${text.slice(0, low).trimEnd()}…`;
}

async function renderPng(
  board: Board,
  unrankedLabel: string,
  theme: ExportTheme,
): Promise<Blob | null> {
  const palette = EXPORT_PALETTES[theme];
  const rows: ExportRow[] = board.tiers.map((tier) => ({
    label: tier.label,
    color: TIER_COLOR_HEX[tier.color],
    textColor: textColorFor(tier.color),
    items: tier.items.map((id) => board.items[id]).filter(Boolean),
    unranked: false,
  }));

  if (board.pool.length > 0) {
    rows.push({
      label: unrankedLabel,
      color: palette.unranked,
      textColor: textColorForHex(palette.unranked),
      items: board.pool.map((id) => board.items[id]).filter(Boolean),
      unranked: true,
    });
  }

  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return null;

  const contentWidth = EXPORT_WIDTH - EXPORT_PADDING * 2 - EXPORT_LABEL_WIDTH - 20;
  const maxChipWidth = contentWidth - 16;

  const layout = rows.map((row) => {
    const lines: ChipLine[][] = [];
    let line: ChipLine[] = [];
    let used = 0;

    for (const text of row.items) {
      measureCtx.font = EXPORT_FONT_CHIP;
      const width = Math.min(
        maxChipWidth,
        Math.max(40, measureCtx.measureText(text).width + EXPORT_CHIP_PADDING * 2),
      );
      const next = line.length === 0 ? width : used + EXPORT_GAP + width;
      if (line.length > 0 && next > contentWidth) {
        lines.push(line);
        line = [];
        used = 0;
      }
      line.push({ text, width });
      used = line.length === 1 ? width : used + EXPORT_GAP + width;
    }

    if (line.length > 0) lines.push(line);
    const height = Math.max(
      EXPORT_ROW_MIN,
      20 + lines.length * EXPORT_CHIP_HEIGHT + Math.max(0, lines.length - 1) * EXPORT_GAP,
    );

    return { row, lines, height };
  });

  const height =
    EXPORT_PADDING * 2 +
    layout.reduce((sum, entry) => sum + entry.height, 0) +
    Math.max(0, layout.length - 1) * EXPORT_GAP;

  const scale = Math.min(
    2,
    Math.sqrt(EXPORT_PIXEL_BUDGET / Math.max(1, EXPORT_WIDTH * height)),
  );
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(EXPORT_WIDTH * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.scale(scale, scale);
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, EXPORT_WIDTH, height);

  let y = EXPORT_PADDING;
  for (const entry of layout) {
    const rowX = EXPORT_PADDING;
    const rowWidth = EXPORT_WIDTH - EXPORT_PADDING * 2;

    roundRectPath(ctx, rowX, y, rowWidth, entry.height, 12);
    ctx.fillStyle = palette.row;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.save();
    roundRectPath(ctx, rowX, y, rowWidth, entry.height, 12);
    ctx.clip();
    ctx.fillStyle = entry.row.color;
    ctx.fillRect(rowX, y, EXPORT_LABEL_WIDTH, entry.height);
    ctx.restore();

    ctx.fillStyle = entry.row.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labelWidth = EXPORT_LABEL_WIDTH - 16;
    if (entry.row.unranked) {
      ctx.font = EXPORT_FONT_UNRANKED;
      const words = entry.row.label.split(/\s+/);
      const lines: string[] = [];
      let current = '';
      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (ctx.measureText(candidate).width <= labelWidth || !current) {
          current = candidate;
        } else {
          lines.push(current);
          current = word;
        }
      }
      if (current) lines.push(current);
      const lineHeight = 15;
      const startY = y + entry.height / 2 - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, index) => {
        ctx.fillText(line, rowX + EXPORT_LABEL_WIDTH / 2, startY + index * lineHeight);
      });
    } else {
      const font = entry.row.label.length > 3 ? EXPORT_FONT_LABEL_SMALL : EXPORT_FONT_LABEL;
      const label = fitText(ctx, entry.row.label, labelWidth, font);
      ctx.fillText(label, rowX + EXPORT_LABEL_WIDTH / 2, y + entry.height / 2);
    }

    let chipY = y + (entry.height - (entry.lines.length * EXPORT_CHIP_HEIGHT + Math.max(0, entry.lines.length - 1) * EXPORT_GAP)) / 2;
    for (const line of entry.lines) {
      let chipX = rowX + EXPORT_LABEL_WIDTH + 10;
      for (const chip of line) {
        roundRectPath(ctx, chipX, chipY, chip.width, EXPORT_CHIP_HEIGHT, 8);
        ctx.fillStyle = palette.chip;
        ctx.fill();
        ctx.strokeStyle = palette.chipBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = EXPORT_FONT_CHIP;
        ctx.fillStyle = palette.text;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const text = fitText(
          ctx,
          chip.text,
          chip.width - EXPORT_CHIP_PADDING * 2,
          EXPORT_FONT_CHIP,
        );
        ctx.fillText(text, chipX + EXPORT_CHIP_PADDING, chipY + EXPORT_CHIP_HEIGHT / 2);
        chipX += chip.width + EXPORT_GAP;
      }
      chipY += EXPORT_CHIP_HEIGHT + EXPORT_GAP;
    }

    y += entry.height + EXPORT_GAP;
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

document.querySelectorAll<HTMLElement>('[data-tier-list]').forEach(initRoot);

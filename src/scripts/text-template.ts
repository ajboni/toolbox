import {
  DEFAULT_PRESET_ID,
  TEMPLATE_PRESETS,
  describeTemplate,
  findPreset,
  renderTemplate,
  type DelimiterMode,
  type FilterMode,
  type SortMode,
  type TemplateIssue,
  type TemplateOptions,
} from '../lib/textTemplate';
import { readStoredState, writeStoredState } from '../lib/persistedState';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { downloadText } from './download';
import { TEXT_TEMPLATE_WIDGET } from '../data/pages/textTemplate';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { wireCopy } from './ui';

const CONTENT_KEY = 'text-template:content';

const schema = {
  sep: 'string',
  hdr: 'number',
  trim: 'number',
  skip: 'number',
  dedupe: 'number',
  sort: 'string',
  fmode: 'string',
  lim: 'number',
} as const;

const URL_DEFAULTS = {
  sep: 'auto',
  hdr: 0,
  trim: 1,
  skip: 1,
  dedupe: 0,
  sort: 'none',
  fmode: 'none',
  lim: 0,
};

const DELIMITER_MODES: DelimiterMode[] = [
  'auto',
  'none',
  'tab',
  'comma',
  'semicolon',
  'pipe',
  'spaces',
  'custom',
];
const SORT_MODES: SortMode[] = ['none', 'asc', 'desc'];
const FILTER_MODES: FilterMode[] = ['none', 'contains', 'regex'];

function pick<T extends string>(value: unknown, allowed: T[], fallback: T): T {
  return typeof value === 'string' && (allowed as string[]).includes(value)
    ? (value as T)
    : fallback;
}

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = TEXT_TEMPLATE_WIDGET[locale];

function initRoot(root: HTMLElement): void {
  const input = root.querySelector<HTMLTextAreaElement>('[data-template-input]');
  const patternInput = root.querySelector<HTMLTextAreaElement>('[data-template-pattern]');
  const output = root.querySelector<HTMLElement>('[data-template-output]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const issues = root.querySelector<HTMLElement>('[data-issues]');
  const presetSelect = root.querySelector<HTMLSelectElement>('[data-preset-select]');
  const delimiterSelect = root.querySelector<HTMLSelectElement>('[data-delimiter-select]');
  const customField = root.querySelector<HTMLElement>('[data-custom-delimiter-field]');
  const customInput = root.querySelector<HTMLInputElement>('[data-custom-delimiter]');
  const headerBox = root.querySelector<HTMLInputElement>('[data-header]');
  const trimBox = root.querySelector<HTMLInputElement>('[data-trim]');
  const skipBox = root.querySelector<HTMLInputElement>('[data-skip-blank]');
  const dedupeBox = root.querySelector<HTMLInputElement>('[data-dedupe]');
  const sortSelect = root.querySelector<HTMLSelectElement>('[data-sort-select]');
  const filterModeSelect = root.querySelector<HTMLSelectElement>('[data-filter-mode]');
  const filterField = root.querySelector<HTMLElement>('[data-filter-field]');
  const filterInput = root.querySelector<HTMLInputElement>('[data-filter-input]');
  const limitInput = root.querySelector<HTMLInputElement>('[data-limit]');
  const suffixInput = root.querySelector<HTMLInputElement>('[data-suffix]');
  const exampleButton = root.querySelector<HTMLButtonElement>('[data-example]');
  const downloadButtons = root.querySelectorAll<HTMLButtonElement>('[data-download]');

  if (
    !input ||
    !patternInput ||
    !output ||
    !status ||
    !presetSelect ||
    !delimiterSelect ||
    !customInput ||
    !headerBox ||
    !trimBox ||
    !skipBox ||
    !dedupeBox ||
    !sortSelect ||
    !filterModeSelect ||
    !filterInput ||
    !limitInput ||
    !suffixInput
  ) {
    return;
  }

  let latest = renderTemplate(input.value, patternInput.value);
  let timer: number | undefined;
  let pristine = false;

  const readOptions = (): TemplateOptions => ({
    delimiter: delimiterSelect.value as DelimiterMode,
    customDelimiter: customInput.value,
    header: headerBox.checked,
    trim: trimBox.checked,
    skipBlank: skipBox.checked,
    filterMode: filterModeSelect.value as FilterMode,
    filter: filterInput.value,
    dedupe: dedupeBox.checked,
    sort: sortSelect.value as SortMode,
    limit: Math.max(0, Number.parseInt(limitInput.value, 10) || 0),
    suffix: suffixInput.value,
  });

  const syncFields = (): void => {
    customField?.toggleAttribute('hidden', delimiterSelect.value !== 'custom');
    filterField?.toggleAttribute('hidden', filterModeSelect.value === 'none');
  };

  const writeOptions = (options: TemplateOptions): void => {
    delimiterSelect.value = pick(options.delimiter, DELIMITER_MODES, 'auto');
    customInput.value = options.customDelimiter ?? '';
    headerBox.checked = options.header ?? false;
    trimBox.checked = options.trim ?? true;
    skipBox.checked = options.skipBlank ?? true;
    filterModeSelect.value = pick(options.filterMode, FILTER_MODES, 'none');
    filterInput.value = options.filter ?? '';
    dedupeBox.checked = options.dedupe ?? false;
    sortSelect.value = pick(options.sort, SORT_MODES, 'none');
    limitInput.value = options.limit && options.limit > 0 ? String(options.limit) : '';
    suffixInput.value = options.suffix ?? '';
    syncFields();
  };

  const renderIssues = (list: TemplateIssue[]): void => {
    if (!issues) return;
    issues.replaceChildren(
      ...list.map((issue) => {
        const item = document.createElement('li');
        item.textContent =
          issue.line === undefined ? issue.message : `Line ${issue.line}: ${issue.message}`;
        return item;
      }),
    );
  };

  const render = (): void => {
    latest = renderTemplate(input.value, patternInput.value, readOptions());
    output.textContent = latest.output;
    status.textContent =
      patternInput.value.trim() === ''
        ? copy.emptyPattern
        : describeTemplate(latest, locale);
    renderIssues(latest.issues);
  };

  const persist = (): void => {
    writeUrlState(
      schema,
      {
        sep: delimiterSelect.value,
        hdr: headerBox.checked ? 1 : 0,
        trim: trimBox.checked ? 1 : 0,
        skip: skipBox.checked ? 1 : 0,
        dedupe: dedupeBox.checked ? 1 : 0,
        sort: sortSelect.value,
        fmode: filterModeSelect.value,
        lim: Math.max(0, Number.parseInt(limitInput.value, 10) || 0),
      },
      { defaults: URL_DEFAULTS },
    );
    writeStoredState(
      CONTENT_KEY,
      {
        input: input.value,
        pattern: patternInput.value,
        customDelimiter: customInput.value,
        filter: filterInput.value,
        suffix: suffixInput.value,
      },
      'session',
    );
  };

  const schedulePersist = (): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(persist, 300);
  };

  const update = (): void => {
    render();
    schedulePersist();
  };

  const applyUrl = (): void => {
    const state = readUrlState(schema);
    delimiterSelect.value = pick(state.sep, DELIMITER_MODES, 'auto');
    headerBox.checked = state.hdr === 1;
    trimBox.checked = state.trim !== 0;
    skipBox.checked = state.skip !== 0;
    dedupeBox.checked = state.dedupe === 1;
    sortSelect.value = pick(state.sort, SORT_MODES, 'none');
    filterModeSelect.value = pick(state.fmode, FILTER_MODES, 'none');
    limitInput.value = typeof state.lim === 'number' && state.lim > 0 ? String(state.lim) : '';
    syncFields();
  };

  const presetForPattern = (text: string): string => {
    const match = TEMPLATE_PRESETS.find((item) => item.pattern === text);
    return match ? match.id : 'custom';
  };

  const stored = readStoredState(CONTENT_KEY, 'session');
  if (typeof stored?.input === 'string') input.value = stored.input;
  if (typeof stored?.pattern === 'string') patternInput.value = stored.pattern;
  if (typeof stored?.customDelimiter === 'string') customInput.value = stored.customDelimiter;
  if (typeof stored?.filter === 'string') filterInput.value = stored.filter;
  if (typeof stored?.suffix === 'string') suffixInput.value = stored.suffix;
  pristine = stored?.input === undefined;

  applyUrl();
  presetSelect.value = presetForPattern(patternInput.value);
  render();
  persist();

  input.addEventListener('input', () => {
    pristine = false;
    update();
  });
  patternInput.addEventListener('input', () => {
    if (presetSelect.value !== 'custom') presetSelect.value = 'custom';
    update();
  });

  for (const box of [headerBox, trimBox, skipBox, dedupeBox]) {
    box.addEventListener('change', update);
  }
  for (const control of [customInput, filterInput, limitInput, suffixInput]) {
    control.addEventListener('input', update);
  }
  sortSelect.addEventListener('change', update);
  delimiterSelect.addEventListener('change', () => {
    syncFields();
    update();
  });
  filterModeSelect.addEventListener('change', () => {
    syncFields();
    update();
  });

  presetSelect.addEventListener('change', () => {
    if (presetSelect.value === 'custom') return;
    const preset = findPreset(presetSelect.value);
    if (pristine) input.value = preset.sample;
    patternInput.value = preset.pattern;
    writeOptions(preset.options);
    render();
    persist();
  });

  exampleButton?.addEventListener('click', () => {
    const preset =
      presetSelect.value === 'custom'
        ? findPreset(DEFAULT_PRESET_ID)
        : findPreset(presetSelect.value);
    if (presetSelect.value !== 'custom') {
      patternInput.value = preset.pattern;
      writeOptions(preset.options);
    }
    input.value = preset.sample;
    pristine = true;
    render();
    persist();
  });

  downloadButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (latest.output) downloadText('text-template.txt', latest.output);
    });
  });

  window.addEventListener('popstate', () => {
    window.clearTimeout(timer);
    applyUrl();
    render();
  });

  wireCopy(root);
}

document.querySelectorAll<HTMLElement>('[data-template-widget]').forEach(initRoot);

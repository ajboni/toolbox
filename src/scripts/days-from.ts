import { addDays, humanizeDays, parseISODate, toISODate } from '../lib/dates';
import { DAYS_FROM_WIDGET } from '../data/pages/daysFrom';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { from: 'date', days: 'number' } as const;
const DEFAULT_DAYS = 30;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = DAYS_FROM_WIDGET[locale];

function formatLongDate(date: Date): string {
  return date.toLocaleDateString(locale === 'es' ? 'es-AR' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function initRoot(root: HTMLElement): void {
  const mode = root.dataset.mode === 'offset' ? 'offset' : 'picker';
  const fromInput = root.querySelector<HTMLInputElement>('[data-from-input]');
  const daysInput = root.querySelector<HTMLInputElement>('[data-days-input]');
  const dateEl = root.querySelector<HTMLElement>('[data-result-date]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  if (!dateEl) return;

  const todayISO = toISODate(new Date());

  const readFrom = (): Date => {
    const state = readUrlState(schema);
    const fromUrl = parseISODate(typeof state.from === 'string' ? state.from : null);
    return fromUrl ?? new Date();
  };

  const readDays = (): number => {
    if (mode === 'offset') {
      const fixed = Number(root.dataset.days);
      return Number.isFinite(fixed) ? fixed : DEFAULT_DAYS;
    }
    const state = readUrlState(schema);
    return typeof state.days === 'number' ? state.days : DEFAULT_DAYS;
  };

  const render = (from: Date, days: number): void => {
    const result = addDays(from, days);
    dateEl.textContent = formatLongDate(result);
    if (!detailEl) return;

    const { weeks, remainderDays, days: absDays } = humanizeDays(days);
    if (days > 0) {
      detailEl.textContent = copy.detailFuture(
        days,
        formatLongDate(from),
        weeks,
        remainderDays,
      );
    } else if (days < 0) {
      detailEl.textContent = copy.detailPast(
        absDays,
        formatLongDate(from),
        weeks,
        remainderDays,
      );
    } else {
      detailEl.textContent = copy.detailSame(formatLongDate(from));
    }
  };

  const currentFrom = mode === 'offset' ? new Date() : readFrom();
  const currentDays = readDays();

  if (fromInput) fromInput.value = toISODate(currentFrom);
  if (daysInput && mode === 'picker') daysInput.value = String(currentDays);
  render(currentFrom, currentDays);

  const update = (): void => {
    if (mode === 'offset') return;
    const from = fromInput ? (parseISODate(fromInput.value) ?? new Date()) : new Date();
    const parsedDays = daysInput ? Number.parseInt(daysInput.value, 10) : DEFAULT_DAYS;
    const days = Number.isFinite(parsedDays) ? parsedDays : DEFAULT_DAYS;
    render(from, days);
    writeUrlState(
      schema,
      { from: toISODate(from), days },
      { defaults: { from: todayISO, days: DEFAULT_DAYS } },
    );
  };

  if (mode === 'picker') {
    fromInput?.addEventListener('input', update);
    fromInput?.addEventListener('change', update);
    daysInput?.addEventListener('input', update);
    daysInput?.addEventListener('change', update);
  }

  wireShare(root);

  if (mode === 'picker') {
    window.addEventListener('popstate', () => {
      const from = readFrom();
      const days = readDays();
      if (fromInput) fromInput.value = toISODate(from);
      if (daysInput) daysInput.value = String(days);
      render(from, days);
    });
  }
}

const roots = document.querySelectorAll<HTMLElement>('[data-days-from]');
roots.forEach(initRoot);

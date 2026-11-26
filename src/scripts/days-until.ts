import {
  daysUntil,
  humanizeDays,
  nextAnnualOccurrence,
  nextNewYear,
  parseISODate,
  toISODate,
} from '../lib/dates';
import { DAYS_UNTIL_WIDGET } from '../data/pages/daysUntil';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { date: 'date' } as const;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = DAYS_UNTIL_WIDGET[locale];

function formatLongDate(date: Date): string {
  return date.toLocaleDateString(locale === 'es' ? 'es-AR' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function initRoot(root: HTMLElement): void {
  const mode = root.dataset.mode === 'annual' ? 'annual' : 'picker';
  const input = root.querySelector<HTMLInputElement>('[data-date-input]');
  const numberEl = root.querySelector<HTMLElement>('[data-result-days]');
  const labelEl = root.querySelector<HTMLElement>('[data-result-label]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  if (!numberEl) return;

  const defaultDate = nextNewYear();
  const defaultISO = toISODate(defaultDate);

  const readPickerTarget = (): Date => {
    const state = readUrlState(schema);
    const fromUrl = parseISODate(typeof state.date === 'string' ? state.date : null);
    return fromUrl ?? defaultDate;
  };

  const resolveTarget = (): Date => {
    if (mode === 'annual') {
      const month = Number(root.dataset.annualMonth);
      const day = Number(root.dataset.annualDay);
      if (Number.isFinite(month) && Number.isFinite(day)) {
        return nextAnnualOccurrence(month, day);
      }
      return defaultDate;
    }
    return readPickerTarget();
  };

  const render = (target: Date): void => {
    const days = daysUntil(target);
    if (days > 0) {
      const { weeks, remainderDays, months } = humanizeDays(days);
      numberEl.textContent = String(days);
      if (labelEl) labelEl.textContent = days === 1 ? copy.day : copy.days;
      if (detailEl) {
        detailEl.textContent = copy.detailFuture(
          weeks,
          remainderDays,
          months,
          formatLongDate(target),
        );
      }
    } else if (days === 0) {
      numberEl.textContent = '0';
      if (labelEl) labelEl.textContent = copy.days;
      if (detailEl) detailEl.textContent = copy.detailToday(formatLongDate(target));
    } else {
      const { days: abs } = humanizeDays(days);
      numberEl.textContent = String(abs);
      if (labelEl) labelEl.textContent = copy.daysAgo;
      if (detailEl) detailEl.textContent = copy.detailPast(formatLongDate(target));
    }
  };

  const currentTarget = resolveTarget();
  if (input) input.value = toISODate(currentTarget);
  render(currentTarget);

  if (input && mode === 'picker') {
    const onInput = (): void => {
      const parsed = parseISODate(input.value);
      if (!parsed) return;
      render(parsed);
      writeUrlState(schema, { date: input.value }, { defaults: { date: defaultISO } });
    };
    input.addEventListener('input', onInput);
    input.addEventListener('change', onInput);
  }

  wireShare(root);

  if (mode === 'picker') {
    window.addEventListener('popstate', () => {
      const target = readPickerTarget();
      if (input) input.value = toISODate(target);
      render(target);
    });
  }
}

const roots = document.querySelectorAll<HTMLElement>('[data-days-until]');
roots.forEach(initRoot);

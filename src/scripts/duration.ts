import { formatYmd, parseISODate, toISODate } from '../lib/dates';
import { durationBetween } from '../lib/duration';
import { DURATION_WIDGET } from '../data/pages/duration';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { from: 'date', to: 'date' } as const;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = DURATION_WIDGET[locale];
const numberFormat = new Intl.NumberFormat(locale === 'es' ? 'es-AR' : 'en-US');

function initRoot(root: HTMLElement): void {
  const fromInput = root.querySelector<HTMLInputElement>('[data-from-input]');
  const toInput = root.querySelector<HTMLInputElement>('[data-to-input]');
  const valueEl = root.querySelector<HTMLElement>('[data-result-value]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  if (!fromInput || !toInput || !valueEl) return;

  const defaults = {
    from: root.dataset.defaultFrom ?? toISODate(new Date()),
    to: root.dataset.defaultTo ?? toISODate(new Date()),
  };

  const render = (): void => {
    const from = parseISODate(fromInput.value);
    const to = parseISODate(toInput.value);
    if (!from || !to) {
      valueEl.textContent = '–';
      if (detailEl) detailEl.textContent = copy.invalid;
      return;
    }

    const result = durationBetween(from, to);
    valueEl.textContent = formatYmd(result, locale);
    if (detailEl) {
      detailEl.textContent = copy.detail(
        result.backwards ? copy.backwards : '',
        numberFormat.format(result.totalDays),
        numberFormat.format(result.totalWeeks),
        numberFormat.format(result.totalHours),
      );
    }
  };

  const applyState = (): void => {
    const state = readUrlState(schema);
    fromInput.value = typeof state.from === 'string' ? state.from : defaults.from;
    toInput.value = typeof state.to === 'string' ? state.to : defaults.to;
  };

  const update = (): void => {
    render();
    writeUrlState(schema, { from: fromInput.value, to: toInput.value }, { defaults });
  };

  applyState();
  render();

  for (const input of [fromInput, toInput]) {
    input.addEventListener('input', update);
    input.addEventListener('change', update);
  }

  wireShare(root);

  window.addEventListener('popstate', () => {
    applyState();
    render();
  });
}

document.querySelectorAll<HTMLElement>('[data-duration-widget]').forEach(initRoot);

import { ageBetween, daysUntilBirthday, formatAge } from '../lib/age';
import { AGE_WIDGET } from '../data/pages/age';
import { parseISODate, toISODate } from '../lib/dates';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { birth: 'date', on: 'date' } as const;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = AGE_WIDGET[locale];
const numberFormat = new Intl.NumberFormat(locale === 'es' ? 'es-AR' : 'en-US');

function initRoot(root: HTMLElement): void {
  const birthInput = root.querySelector<HTMLInputElement>('[data-birth-input]');
  const onInput = root.querySelector<HTMLInputElement>('[data-on-input]');
  const valueEl = root.querySelector<HTMLElement>('[data-result-value]');
  const unitEl = root.querySelector<HTMLElement>('[data-result-unit]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  if (!birthInput || !onInput || !valueEl) return;

  const defaults = {
    birth: root.dataset.defaultBirth ?? '2000-01-01',
    on: root.dataset.defaultOn ?? toISODate(new Date()),
  };

  const render = (): void => {
    const birth = parseISODate(birthInput.value);
    const on = parseISODate(onInput.value) ?? new Date();

    if (!birth) {
      valueEl.textContent = '–';
      if (unitEl) unitEl.textContent = '';
      if (detailEl) detailEl.textContent = copy.pickBirth;
      return;
    }

    const age = ageBetween(birth, on);
    if (!age) {
      valueEl.textContent = '–';
      if (unitEl) unitEl.textContent = copy.notBornYet;
      if (detailEl) detailEl.textContent = copy.afterDate;
      return;
    }

    valueEl.textContent = String(age.years);
    if (unitEl) unitEl.textContent = age.years === 1 ? copy.yearOld : copy.yearsOld;
    if (detailEl) {
      const days = daysUntilBirthday(birth, on);
      detailEl.textContent = copy.detail(
        formatAge(age, locale),
        numberFormat.format(age.totalDays),
        numberFormat.format(age.totalWeeks),
        days,
      );
    }
  };

  const applyState = (): void => {
    const state = readUrlState(schema);
    birthInput.value = typeof state.birth === 'string' ? state.birth : defaults.birth;
    onInput.value = typeof state.on === 'string' ? state.on : defaults.on;
  };

  const update = (): void => {
    render();
    writeUrlState(schema, { birth: birthInput.value, on: onInput.value }, { defaults });
  };

  applyState();
  render();

  for (const input of [birthInput, onInput]) {
    input.addEventListener('input', update);
    input.addEventListener('change', update);
  }

  wireShare(root);

  window.addEventListener('popstate', () => {
    applyState();
    render();
  });
}

document.querySelectorAll<HTMLElement>('[data-age-widget]').forEach(initRoot);

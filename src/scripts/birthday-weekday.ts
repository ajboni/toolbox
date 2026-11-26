import {
  birthdayTableHtml,
  buildBirthdayView,
  weekdayCountsHtml,
} from '../lib/birthdayView';
import { BIRTHDAY_WIDGET } from '../data/pages/birthdayWeekday';
import { parseISODate } from '../lib/dates';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { birth: 'date' } as const;
const CURRENT_CLASS = 'bg-zinc-100 dark:bg-zinc-800/60';

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = BIRTHDAY_WIDGET[locale];

function initRoot(root: HTMLElement): void {
  const birthInput = root.querySelector<HTMLInputElement>('[data-birth-input]');
  const summaryEl = root.querySelector<HTMLElement>('[data-summary]');
  const countsEl = root.querySelector<HTMLElement>('[data-counts]');
  const bodyEl = root.querySelector<HTMLElement>('[data-table-body]');
  if (!birthInput || !bodyEl) return;

  const defaults = { birth: root.dataset.defaultBirth ?? '2000-01-01' };
  const countsHighlight = root.dataset.countsHighlight ?? '';
  const rowHighlight = root.dataset.rowHighlight ?? '';

  const render = (): void => {
    const birth = parseISODate(birthInput.value);
    if (!birth) {
      if (summaryEl) summaryEl.textContent = copy.invalid;
      if (countsEl) countsEl.innerHTML = '';
      bodyEl.innerHTML = '';
      return;
    }

    const view = buildBirthdayView(birth, undefined, undefined, locale);
    if (summaryEl) summaryEl.textContent = view.summary;
    if (countsEl) countsEl.innerHTML = weekdayCountsHtml(view, countsHighlight, locale);
    bodyEl.innerHTML = birthdayTableHtml(view, {
      currentClass: CURRENT_CLASS,
      nextClass: rowHighlight,
    }, locale);
  };

  const applyState = (): void => {
    const state = readUrlState(schema);
    birthInput.value =
      typeof state.birth === 'string' ? state.birth : defaults.birth;
  };

  const update = (): void => {
    render();
    writeUrlState(schema, { birth: birthInput.value }, { defaults });
  };

  applyState();
  render();

  birthInput.addEventListener('input', update);
  birthInput.addEventListener('change', update);

  wireShare(root);

  window.addEventListener('popstate', () => {
    applyState();
    render();
  });
}

document
  .querySelectorAll<HTMLElement>('[data-birthday-widget]')
  .forEach(initRoot);

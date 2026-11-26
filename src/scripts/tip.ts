import { formatMoney, splitTip } from '../lib/tip';
import { TIP_WIDGET } from '../data/pages/tip';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { bill: 'number', tip: 'number', people: 'number' } as const;
const defaults = { bill: 100, tip: 15, people: 2 };

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = TIP_WIDGET[locale];

function initRoot(root: HTMLElement): void {
  const billInput = root.querySelector<HTMLInputElement>('[data-bill-input]');
  const tipInput = root.querySelector<HTMLInputElement>('[data-tip-input]');
  const peopleInput = root.querySelector<HTMLInputElement>('[data-people-input]');
  const valueEl = root.querySelector<HTMLElement>('[data-result-value]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  const extraEl = root.querySelector<HTMLElement>('[data-result-extra]');
  if (!billInput || !tipInput || !peopleInput || !valueEl) return;
  const readNumber = (input: HTMLInputElement, fallback: number): number => {
    const parsed = Number(input.value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const paint = (): void => {
    const bill = readNumber(billInput, defaults.bill);
    const tip = readNumber(tipInput, defaults.tip);
    const people = readNumber(peopleInput, defaults.people);
    const result = splitTip(bill, tip, people);

    if (!result) {
      valueEl.textContent = '–';
      if (detailEl) detailEl.textContent = copy.error;
      if (extraEl) extraEl.textContent = '';
      return;
    }

    valueEl.textContent = formatMoney(result.perPerson, locale);
    if (detailEl) {
      detailEl.textContent = `${copy.tipLabel} ${formatMoney(result.tipAmount, locale)} • ${copy.totalLabel} ${formatMoney(result.total, locale)}`;
    }
    if (extraEl) {
      extraEl.textContent = `${copy.tipPerPerson} ${formatMoney(result.tipPerPerson, locale)}`;
    }
  };

  const applyState = (): void => {
    const state = readUrlState(schema);
    billInput.value = String(typeof state.bill === 'number' ? state.bill : defaults.bill);
    tipInput.value = String(typeof state.tip === 'number' ? state.tip : defaults.tip);
    peopleInput.value = String(typeof state.people === 'number' ? state.people : defaults.people);
  };

  const update = (): void => {
    paint();
    writeUrlState(
      schema,
      {
        bill: readNumber(billInput, defaults.bill),
        tip: readNumber(tipInput, defaults.tip),
        people: readNumber(peopleInput, defaults.people),
      },
      { defaults },
    );
  };

  applyState();
  paint();

  for (const input of [billInput, tipInput, peopleInput]) {
    input.addEventListener('input', update);
    input.addEventListener('change', update);
  }

  wireShare(root);

  window.addEventListener('popstate', () => {
    applyState();
    paint();
  });
}

document.querySelectorAll<HTMLElement>('[data-tip-widget]').forEach(initRoot);

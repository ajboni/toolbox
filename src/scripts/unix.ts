import {
  epochToMillis,
  formatRelative,
  isValidDate,
  millisToEpoch,
} from '../lib/timestamp';
import { UNIX_WIDGET } from '../data/pages/unix';
import { DEFAULT_LOCALE, isLocale } from '../lib/i18n';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { wireShare } from './ui';

const schema = { t: 'number' } as const;

const localeValue = document.documentElement.dataset.locale;
const locale = isLocale(localeValue) ? localeValue : DEFAULT_LOCALE;
const copy = UNIX_WIDGET[locale];
const numberFormat = new Intl.NumberFormat(locale === 'es' ? 'es-AR' : 'en-US');

function toLocalInput(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function initRoot(root: HTMLElement): void {
  const epochInput = root.querySelector<HTMLInputElement>('[data-epoch-input]');
  const dateInput = root.querySelector<HTMLInputElement>('[data-datetime-input]');
  const utcEl = root.querySelector<HTMLElement>('[data-result-utc]');
  const detailEl = root.querySelector<HTMLElement>('[data-result-detail]');
  const extraEl = root.querySelector<HTMLElement>('[data-result-extra]');
  if (!epochInput || !dateInput || !utcEl) return;

  const defaultSeconds = Math.floor(Date.now() / 1000);

  const paint = (date: Date): void => {
    const epoch = millisToEpoch(date);
    utcEl.textContent = date.toUTCString();
    if (detailEl) {
      detailEl.textContent = `${copy.localTime}: ${date.toLocaleString(
        locale === 'es' ? 'es-AR' : 'en-US',
        {
          dateStyle: 'full',
          timeStyle: 'short',
        },
      )}`;
    }
    if (extraEl) {
      extraEl.textContent = `${copy.seconds}: ${numberFormat.format(epoch.seconds)} • ${copy.milliseconds}: ${numberFormat.format(epoch.milliseconds)} • ${formatRelative(epoch.milliseconds, Date.now(), locale)}`;
    }
  };

  const fromEpoch = (): void => {
    const millis = epochToMillis(epochInput.value);
    if (millis == null) {
      utcEl.textContent = '–';
      if (detailEl) detailEl.textContent = copy.invalid;
      if (extraEl) extraEl.textContent = '';
      return;
    }
    const date = new Date(millis);
    if (!isValidDate(date)) {
      utcEl.textContent = '–';
      if (detailEl) detailEl.textContent = copy.outOfRange;
      if (extraEl) extraEl.textContent = '';
      return;
    }
    dateInput.value = toLocalInput(date);
    paint(date);
    writeUrlState(
      schema,
      { t: Math.floor(millis / 1000) },
      { defaults: { t: defaultSeconds } },
    );
  };

  const fromDate = (): void => {
    const date = new Date(dateInput.value);
    if (!isValidDate(date)) return;
    epochInput.value = String(millisToEpoch(date).seconds);
    paint(date);
    writeUrlState(
      schema,
      { t: Math.floor(date.getTime() / 1000) },
      { defaults: { t: defaultSeconds } },
    );
  };

  const applyState = (): void => {
    const state = readUrlState(schema);
    const seconds = typeof state.t === 'number' ? state.t : defaultSeconds;
    const date = new Date(seconds * 1000);
    epochInput.value = String(seconds);
    dateInput.value = toLocalInput(date);
    paint(date);
  };

  applyState();

  epochInput.addEventListener('input', fromEpoch);
  dateInput.addEventListener('change', fromDate);

  wireShare(root);

  window.addEventListener('popstate', applyState);
}

document.querySelectorAll<HTMLElement>('[data-unix-widget]').forEach(initRoot);

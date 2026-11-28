export const APP_BANNER_DELAY_MS = 15_000;

export function scheduleAppBanner(show: () => void) {
  return setTimeout(show, APP_BANNER_DELAY_MS);
}
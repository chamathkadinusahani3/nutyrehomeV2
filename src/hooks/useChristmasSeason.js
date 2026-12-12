import { useMemo } from 'react';

// The festive theme runs from 1 December to 6 January (Twelfth Night).
// Add ?christmas=on or ?christmas=off to the URL to preview or hide it
// regardless of the date.
export function isChristmasSeason(date = new Date()) {
  if (typeof window !== 'undefined') {
    const flag = new URLSearchParams(window.location.search).get('christmas');
    if (flag === 'on') return true;
    if (flag === 'off') return false;
  }
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export function useChristmasSeason() {
  return useMemo(() => isChristmasSeason(), []);
}

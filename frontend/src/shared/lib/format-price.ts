const KOPECKS_PER_UAH = 100;

const formatters = new Map<string, Intl.NumberFormat>();

function getFormatter(locale: string, withKopecks: boolean) {
  const key = `${locale}:${withKopecks}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    const digits = withKopecks ? 2 : 0;
    formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    formatters.set(key, formatter);
  }
  return formatter;
}

/** 24900 → "249 ₴", 24950 → "249,50 ₴" (uk) / "249.50 ₴" (en). */
export function formatPrice(kopecks: number, locale: string) {
  const withKopecks = kopecks % KOPECKS_PER_UAH !== 0;
  const amount = getFormatter(locale, withKopecks).format(kopecks / KOPECKS_PER_UAH);
  return `${amount} ₴`;
}

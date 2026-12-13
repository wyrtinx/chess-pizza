const SEPARATORS = /[\s\-()]/g;
const E164_UA = /^\+380\d{9}$/;
const LOCAL_UA = /^0\d{9}$/;
const E164_UA_PARTS = /^\+380(\d{2})(\d{3})(\d{2})(\d{2})$/;

/** "067 000-11-22" → "+380670001122"; null if it is not a Ukrainian number. */
export function normalizePhone(input: string): string | null {
  const compact = input.replace(SEPARATORS, '');
  if (E164_UA.test(compact)) return compact;
  if (LOCAL_UA.test(compact)) return `+38${compact}`;
  return null;
}

/** "+380670001122" → "+380 67 000 11 22" (E.123, non-breaking spaces). */
export function formatPhone(e164: string) {
  const parts = E164_UA_PARTS.exec(e164);
  if (!parts) return e164;
  return ['+380', ...parts.slice(1)].join(' ');
}

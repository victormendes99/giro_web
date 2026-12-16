/** Brazilian date helpers (dd/mm/yyyy). */

const BR_DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseBrDate(value: string): Date | null {
  const match = value.trim().match(BR_DATE_RE);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function parseIsoDate(value: string): Date | null {
  const match = value.trim().match(ISO_DATE_RE);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatBrDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function daysUntilBrDate(value: string, today = new Date()): number | null {
  const target = parseBrDate(value);
  if (!target) return null;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export type ExpiryStatus = "ok" | "warning" | "expired";

/** warning = 7 days or less remaining (including today). */
export function getExpiryStatus(
  expiryDate: string,
  today = new Date(),
): ExpiryStatus {
  const days = daysUntilBrDate(expiryDate, today);
  if (days === null) return "ok";
  if (days < 0) return "expired";
  if (days <= 7) return "warning";
  return "ok";
}

/** Inclusive range check. `fromIso` / `toIso` use yyyy-mm-dd (native date input). */
export function isBrDateInRange(
  brDate: string,
  fromIso?: string,
  toIso?: string,
): boolean {
  const value = parseBrDate(brDate);
  if (!value) return false;

  if (fromIso) {
    const from = parseIsoDate(fromIso);
    if (from && value < from) return false;
  }

  if (toIso) {
    const to = parseIsoDate(toIso);
    if (to && value > to) return false;
  }

  return true;
}

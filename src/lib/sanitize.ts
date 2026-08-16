const TAG_RE = /<[^>]*>/g;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;

export function sanitizeText(value: string): string {
  return value
    .replace(TAG_RE, "")
    .replace(CONTROL_RE, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeEmail(value: string): string {
  return sanitizeText(value).toLowerCase();
}

const TOKEN_MAGIC = 0xa0;

const toBase64Url = (bytes) => {
  const binary = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (str) => {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  const binary = atob(padded);
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
};

export const stripHostPath = (pathname) => {
  if (typeof pathname !== 'string') return '/';
  return pathname.replace(/\/aliyahost\/?$/i, '') || '/';
};

export const encodeInviteToken = (guestName, selectedEventIds, allEventIds) => {
  const validIds = Array.isArray(selectedEventIds) && selectedEventIds.length > 0
    ? selectedEventIds
    : allEventIds;

  let mask = 0;
  allEventIds.forEach((id, idx) => {
    if (validIds.includes(id)) mask |= 1 << idx;
  });
  if (mask === 0) mask = (1 << allEventIds.length) - 1;

  const trimmedGuest = typeof guestName === 'string' ? guestName.trim() : '';
  const nameBytes = trimmedGuest ? new TextEncoder().encode(trimmedGuest) : new Uint8Array(0);
  const payload = new Uint8Array(1 + nameBytes.length);
  payload[0] = TOKEN_MAGIC | mask;
  payload.set(nameBytes, 1);

  return toBase64Url(payload);
};

export const decodeInviteToken = (token, allEventIds) => {
  if (!token || typeof token !== 'string') return null;

  try {
    const bytes = fromBase64Url(token.trim());
    if (bytes.length < 1 || (bytes[0] & 0xf0) !== TOKEN_MAGIC) return null;

    const mask = bytes[0] & 0x0f;
    const eventIds = allEventIds.filter((_, idx) => (mask & (1 << idx)) !== 0);
    if (eventIds.length === 0) return null;

    const guest =
      bytes.length > 1
        ? new TextDecoder('utf-8', { fatal: true }).decode(bytes.slice(1)).trim() || null
        : null;

    return { guest, eventIds };
  } catch {
    return null;
  }
};

export const buildInviteUrl = ({ origin, pathname, guestName, selectedEventIds, allEventIds }) => {
  const cleanPath = stripHostPath(pathname);
  const url = new URL(origin + cleanPath);
  const trimmedGuest = typeof guestName === 'string' ? guestName.trim() : '';
  const isAllSelected =
    !Array.isArray(selectedEventIds) ||
    selectedEventIds.length === 0 ||
    selectedEventIds.length >= allEventIds.length;

  if (trimmedGuest || !isAllSelected) {
    url.searchParams.set('i', encodeInviteToken(trimmedGuest, selectedEventIds, allEventIds));
  }

  return url.toString();
};

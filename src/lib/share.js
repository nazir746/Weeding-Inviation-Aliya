import { sanitizeGuestName } from './inviteToken.js';

/**
 * Copy plain text to the clipboard with a legacy execCommand fallback
 * for environments where navigator.clipboard is unavailable or restricted.
 */
export const copyTextToClipboard = async (text) => {
  if (typeof text !== 'string') return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to legacy textarea fallback */
    }
  }

  if (typeof document === 'undefined' || !document.body) return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
};

/**
 * Build the WhatsApp/clipboard share message with the invite URL on line 1
 * so WhatsApp renders the Open Graph preview card for both Copy and Send.
 */
export const buildHostSharePayload = ({ inviteUrl, guestName, selectedEvents, wedding }) => {
  const trimmed = sanitizeGuestName(guestName);
  const greetingLine = trimmed ? `Assalamu Alaikum ${trimmed},\n\n` : '';
  const eventLines = (selectedEvents || [])
    .map((ev) => `• *${ev.title}:* ${ev.dayLabel} · ${ev.time} (${ev.venueShort})`)
    .join('\n');
  const message = `${greetingLine}*Wedding Invitation: ${wedding.names}*\n${eventLines}\n*City:* ${wedding.locationShort}\n*Contact:* ${wedding.contactPhone}`;
  return `${inviteUrl}\n\n${message}`;
};

/**
 * Build the public guest share text and combined URL-first payload for ActionsBar.
 */
export const buildActionShareMessage = ({ eventSummary, datesLine, wedding }) =>
  `*Wedding Invitation: ${wedding.names}*\n*Events:* ${eventSummary}\n*Date:* ${datesLine}\n*Location:* ${wedding.locationShort}`;

export const buildActionSharePayload = ({ shareUrl, shareText }) =>
  `${shareUrl}\n\n${shareText}`;

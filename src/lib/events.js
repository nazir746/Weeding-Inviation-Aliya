import { wedding } from '../weddingConfig.js';

const ORDINAL = (n) => {
  const num = Number(n);
  if (num % 100 >= 11 && num % 100 <= 13) return `${num}th`;
  switch (num % 10) {
    case 1:
      return `${num}st`;
    case 2:
      return `${num}nd`;
    case 3:
      return `${num}rd`;
    default:
      return `${num}th`;
  }
};

export const stripHostPath = (pathname) => {
  if (typeof pathname !== 'string') return '/';
  return pathname.replace(/\/aliyahost\/?$/i, '') || '/';
};

export const ALL_EVENT_IDS = wedding.events.map((e) => e.id);

export const parseEventsParam = (raw) => {
  if (!raw || typeof raw !== 'string') return ALL_EVENT_IDS;
  const requested = new Set(
    raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
  const ordered = ALL_EVENT_IDS.filter((id) => requested.has(id));
  return ordered.length > 0 ? ordered : ALL_EVENT_IDS;
};

export const getSelectedEvents = (eventIds) => {
  const validSet = new Set(Array.isArray(eventIds) && eventIds.length > 0 ? eventIds : ALL_EVENT_IDS);
  const filtered = wedding.events.filter((e) => validSet.has(e.id));
  return filtered.length > 0 ? filtered : wedding.events;
};

export const getSelectedVenues = (selectedEvents) => {
  const list = selectedEvents?.length ? selectedEvents : wedding.events;
  const byVenue = new Map();

  for (const ev of list) {
    if (!byVenue.has(ev.venueId)) byVenue.set(ev.venueId, []);
    byVenue.get(ev.venueId).push(ev);
  }

  return wedding.venues
    .filter((v) => byVenue.has(v.id))
    .map((v) => {
      const evs = byVenue.get(v.id);
      const names = evs.map((e) => e.shortLabel).join(' · ');
      const days =
        evs.length === 1
          ? evs[0].shortDate
          : `${evs[0].dayNum}–${evs[evs.length - 1].dayNum} Dec`;
      return {
        ...v,
        badge: `${names} (${days})`,
      };
    });
};

export const formatSelectedDatesLine = (selectedEvents) => {
  const list = selectedEvents?.length ? selectedEvents : wedding.events;
  const nums = list.map((e) => e.dayNum);
  if (nums.length === 1) return `${nums[0]} December 2026`;
  const last = nums[nums.length - 1];
  return `${nums.slice(0, -1).join(', ')} & ${last} December 2026`;
};

export const formatOrdinalDatesLine = (selectedEvents) => {
  const list = selectedEvents?.length ? selectedEvents : wedding.events;
  const parts = list.map((e) => ORDINAL(e.dayNum));
  if (parts.length === 1) return `${parts[0]} December 2026`;
  const last = parts[parts.length - 1];
  return `${parts.slice(0, -1).join(', ')} & ${last} December 2026`;
};

export const joinLabels = (items) => {
  if (!items || items.length === 0) return 'All Events';
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(', ')} & ${items[items.length - 1]}`;
};

export const getRsvpEventOptions = (selectedEvents) => {
  const list = selectedEvents?.length ? selectedEvents : wedding.events;
  if (list.length === wedding.events.length) {
    return [
      'All Events',
      'Mehndi, Nikkah & Rukhsati',
      'Nikkah & Walima',
      'Mehndi Only',
      'Nikkah Only',
      'Walima Only',
    ];
  }
  if (list.length === 1) {
    return [list[0].title];
  }
  const combined = joinLabels(list.map((e) => e.shortLabel));
  return [combined, ...list.map((e) => `${e.shortLabel} Only`)];
};

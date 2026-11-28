// ═══════════════════════════════════════════════════════════════
//  WEDDING CONFIG
// ═══════════════════════════════════════════════════════════════

import { decodeInviteToken } from './lib/inviteToken.js';

const searchParams =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const pathname =
  typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '').toLowerCase() : '';

const inviteParamRaw = searchParams?.get('i')?.trim() || null;
const guestParamFallback = searchParams?.get('guest')?.trim() || null;
const eventsParamRaw = searchParams?.get('events')?.trim() || null;
const isHostMode = pathname === '/aliyahost' || (searchParams?.has('host') ?? false);

const EVENTS = [
  {
    id: 'mehndi',
    shortLabel: 'Mehndi',
    title: 'Mehndi Ceremony',
    dayLabel: 'Thursday, 3 December',
    shortDate: '3 Dec',
    dayNum: '3',
    monthShort: 'Dec',
    time: '11:00 AM',
    year: '2026',
    dateISO: '2026-12-03T11:00:00+05:30',
    durationHours: 4,
    venueId: 'aliya-home',
    venueShort: 'White House',
    desc: 'Henna & celebrations · White House',
  },
  {
    id: 'nikkah',
    shortLabel: 'Nikkah',
    title: 'Nikkah Ceremony',
    dayLabel: 'Friday, 4 December',
    shortDate: '4 Dec',
    dayNum: '4',
    monthShort: 'Dec',
    time: 'After Isha',
    year: '2026',
    dateISO: '2026-12-04T20:30:00+05:30',
    durationHours: 4,
    venueId: 'aliya-home',
    venueShort: 'White House',
    desc: 'The sacred union · White House',
  },
  {
    id: 'rukhsati',
    shortLabel: 'Rukhsati',
    title: 'Rukhsati',
    dayLabel: 'Saturday, 5 December',
    shortDate: '5 Dec',
    dayNum: '5',
    monthShort: 'Dec',
    time: 'After Isha',
    year: '2026',
    dateISO: '2026-12-05T20:30:00+05:30',
    durationHours: 3,
    venueId: 'aliya-home',
    venueShort: 'White House',
    desc: 'Warm farewell & blessings · White House',
  },
  {
    id: 'walima',
    shortLabel: 'Walima',
    title: 'Walima Reception',
    dayLabel: 'Sunday, 6 December',
    shortDate: '6 Dec',
    dayNum: '6',
    monthShort: 'Dec',
    time: '10:00 AM',
    year: '2026',
    dateISO: '2026-12-06T10:00:00+05:30',
    durationHours: 4,
    venueId: 'walima-home',
    venueShort: 'Aman House',
    desc: 'Festive feast & celebrations · Aman House',
  },
];

const ALL_EVENT_IDS = EVENTS.map((e) => e.id);

const parseInitialEventIds = (raw) => {
  if (!raw) return ALL_EVENT_IDS;
  const req = new Set(
    raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
  const filtered = ALL_EVENT_IDS.filter((id) => req.has(id));
  return filtered.length > 0 ? filtered : ALL_EVENT_IDS;
};

const decodedInvite = decodeInviteToken(inviteParamRaw, ALL_EVENT_IDS);
const guestParam = decodedInvite ? decodedInvite.guest : guestParamFallback;
const initialEventIds = decodedInvite ? decodedInvite.eventIds : parseInitialEventIds(eventsParamRaw);

export const wedding = {
  // ── Couple ──
  groom: 'Nazir',
  bride: 'Aliya',
  names: 'Aliya & Nazir',
  monogram: 'A & N',

  // ── Parents ──
  groomFather: 'Imran Shafi Khanushiya',
  groomMother: 'Mumtaz Imran Khanushiya',
  brideFather: 'Abdul Salam Ibrahim Dhapa',
  brideMother: 'Nasim Abdul Salam Dhapa',

  // ── Events (IST +05:30 so countdown & calendar are accurate worldwide) ──
  mehndiDateISO: '2026-12-03T11:00:00+05:30',
  nikkahDateISO: '2026-12-04T20:30:00+05:30',
  rukhsatiDateISO: '2026-12-05T20:30:00+05:30',
  walimahDateISO: '2026-12-06T10:00:00+05:30',

  // Countdown targets the Nikkah ceremony
  dateISO: '2026-12-04T20:30:00+05:30',
  displayDate: '3rd, 4th, 5th & 6th December 2026',
  displayTime: 'After Isha',
  mehndiDurationHours: 4,
  durationHours: 4,
  rukhsatiDurationHours: 3,
  walimahDurationHours: 4,

  // ── Venues ──
  venue: 'White House',
  locationShort: 'Himmatnagar, Gujarat',
  address: 'White House, Near Ilol Police Station, Ilol, Himmatnagar, Sabarkantha, Gujarat',
  // Exact White House pin: 23.6459004, 72.9022999
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=23.6459004,72.9022999&t=&z=17&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=23.6459004,72.9022999',

  walimahVenue: 'Aman House (At Home)',
  walimahAddress:
    'Aman House, Opposite Ammar Bin Yasin Masjid, Ilol Talav, Himmatnagar, Sabarkantha, Gujarat',

  venues: [
    {
      id: 'aliya-home',
      badge: 'Mehndi · Nikkah · Rukhsati (3–5 Dec)',
      name: 'White House',
      address: 'White House, Near Ilol Police Station, Ilol, Himmatnagar, Sabarkantha, Gujarat',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=23.6459004,72.9022999&t=&z=17&ie=UTF8&iwloc=&output=embed',
      mapsDirectionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=23.6459004,72.9022999',
    },
    {
      id: 'walima-home',
      badge: 'Walima Reception (6 Dec)',
      name: 'Aman House (At Home)',
      address:
        'Aman House, Opposite Ammar Bin Yasin Masjid, Ilol Talav, Himmatnagar, Sabarkantha, Gujarat',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=23.6498716,72.893228&t=&z=17&ie=UTF8&iwloc=&output=embed',
      mapsDirectionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=23.6498716,72.893228',
    },
  ],

  // ── Music ──
  musicUrl: '/shukran_allah_remix.mp3',

  // ── Contact ──
  contactPhone: '+91 78638 85185',
  contactPhoneHref: 'tel:+917863885185',
  contactWhatsAppUrl: 'https://wa.me/917863885185',

  // ── Social ──
  hashtag: '#AliyaAndNazir',

  // ── Schedule & Canonical Events ──
  events: EVENTS,
  schedule: EVENTS.map((ev) => ({
    id: ev.id,
    date: ev.shortDate,
    time: ev.time,
    event: ev.title,
    desc: ev.desc,
  })),
  selectedEventIds: initialEventIds,

  // ── Gallery ──
  gallery: [],

  // ── Guest ──
  guest: guestParam,
  isHostMode,

  // ── Quranic Quote ──
  quote:
    'And among His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
  quoteRef: '— Surah Ar-Rum [30:21]',
};

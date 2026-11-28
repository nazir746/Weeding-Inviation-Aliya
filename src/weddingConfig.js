// ═══════════════════════════════════════════════════════════════
//  WEDDING CONFIG
// ═══════════════════════════════════════════════════════════════

const searchParams =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;

const guestParam = searchParams?.get('guest')?.trim() || null;
const isHostMode = searchParams?.has('host') ?? false;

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
  // Primary venue (Aliya's family home for Mehndi, Nikkah & Rukhsati)
  venue: 'White House',
  locationShort: 'Himmatnagar, Gujarat',
  address: 'White House, Near Ilol Police Station, Ilol, Himmatnagar, Sabarkantha, Gujarat',
  // Exact White House pin: 23.6459004, 72.9022999
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=23.6459004,72.9022999&t=&z=17&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=23.6459004,72.9022999',

  // Walima venue (Aman House, Ilol Talav)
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

  // ── Social ──
  hashtag: '#AliyaAndNazir',

  // ── Schedule ──
  schedule: [
    { date: '3 Dec', time: '11:00 AM', event: 'Mehndi Ceremony', desc: 'Henna & celebrations · White House' },
    { date: '4 Dec', time: 'After Isha', event: 'Nikkah Ceremony', desc: 'The sacred union · White House' },
    { date: '5 Dec', time: 'After Isha', event: 'Rukhsati', desc: 'Warm farewell & blessings · White House' },
    { date: '6 Dec', time: '10:00 AM', event: 'Walima Reception', desc: 'Festive feast & celebrations · Aman House' },
  ],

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

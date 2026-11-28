import { useState, useEffect } from 'react';
import { wedding } from '../weddingConfig';

const pad = (n) => String(n).padStart(2, '0');

const CountdownBox = ({ value, label }) => (
  <div className="countdown-box flex flex-col items-center min-w-[46px] sm:min-w-[54px]">
    <div className="w-10 sm:w-12 h-9 sm:h-10 flex items-center justify-center">
      <span
        className="text-2xl sm:text-3xl md:text-4xl tabular-nums gold-gradient-text block text-center"
        style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, lineHeight: 1 }}
      >
        {pad(value)}
      </span>
    </div>
    <span
      className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.3em] mt-1.5 font-sans"
      style={{ color: 'rgba(212,175,55,0.45)' }}
    >
      {label}
    </span>
  </div>
);

const computeCountdown = (selectedEvents) => {
  const list = selectedEvents?.length ? selectedEvents : wedding.events;
  const primary = list.find((e) => e.id === 'nikkah') || list[0];
  const now = Date.now();
  const primaryMs = new Date(primary.dateISO).getTime();
  const distance = primaryMs - now;

  if (distance >= 0) {
    return {
      message: null,
      timeLeft: {
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
      },
    };
  }

  const upcomingOrActive = list.filter((e) => {
    const startMs = new Date(e.dateISO).getTime();
    const endMs = startMs + (e.durationHours || 4) * 3600 * 1000;
    return now <= endMs;
  });

  if (upcomingOrActive.length === 0) {
    return {
      message: 'Alhamdulillah — Thank you for blessing our union!',
      timeLeft: null,
    };
  }

  const active = upcomingOrActive.find((e) => now >= new Date(e.dateISO).getTime()) || upcomingOrActive[0];
  if (active.id === 'walima') {
    return {
      message: 'Alhamdulillah — Walima Reception today at 10:00 AM!',
      timeLeft: null,
    };
  }

  return {
    message: `Alhamdulillah — ${active.title} celebrations are underway!`,
    timeLeft: null,
  };
};

const Countdown = ({ selectedEvents }) => {
  const [state, setState] = useState(() => computeCountdown(selectedEvents));

  useEffect(() => {
    const t = setInterval(() => {
      setState(computeCountdown(selectedEvents));
    }, 1000);
    return () => clearInterval(t);
  }, [selectedEvents]);

  const { timeLeft, message } = state;

  if (message) {
    return (
      <p
        className="font-serif italic text-center px-3"
        style={{ color: 'rgba(212,175,55,0.85)', fontSize: '1.1rem' }}
      >
        {message}
      </p>
    );
  }

  return (
    <div className="flex justify-center items-center gap-1.5 sm:gap-3 md:gap-5 w-full max-w-full">
      <CountdownBox value={timeLeft?.days ?? 0} label="Days" />
      <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
        :
      </div>
      <CountdownBox value={timeLeft?.hours ?? 0} label="Hours" />
      <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
        :
      </div>
      <CountdownBox value={timeLeft?.minutes ?? 0} label="Mins" />
      <div className="self-start pt-2 text-xl sm:text-2xl font-thin" style={{ color: 'rgba(212,175,55,0.25)' }}>
        :
      </div>
      <CountdownBox value={timeLeft?.seconds ?? 0} label="Secs" />
    </div>
  );
};

export default Countdown;

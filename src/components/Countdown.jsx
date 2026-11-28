import { useState, useEffect } from 'react';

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

const computeCountdown = (targetDate, rukhsatiDate, walimahDate) => {
  const now = Date.now();
  const nikkahMs = new Date(targetDate).getTime();
  const distance = nikkahMs - now;

  if (distance >= 0) {
    return {
      phase: 'countdown',
      timeLeft: {
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
      },
    };
  }

  const rukhsatiStartMs = rukhsatiDate ? new Date(rukhsatiDate).getTime() : nikkahMs + 24 * 3600 * 1000;
  const walimahStartMs = walimahDate ? new Date(walimahDate).getTime() : rukhsatiStartMs + 13.5 * 3600 * 1000;
  const walimahEndMs = walimahStartMs + 8 * 3600 * 1000;

  if (now < rukhsatiStartMs) {
    return { phase: 'nikkah', timeLeft: null };
  }
  if (now < walimahStartMs) {
    return { phase: 'rukhsati', timeLeft: null };
  }
  if (now <= walimahEndMs) {
    return { phase: 'walima', timeLeft: null };
  }
  return { phase: 'completed', timeLeft: null };
};

const PHASE_MESSAGES = {
  nikkah: 'Alhamdulillah — Nikkah celebrations are underway!',
  rukhsati: 'Alhamdulillah — Rukhsati celebrations & blessings today!',
  walima: 'Alhamdulillah — Walima Reception today at 10:00 AM!',
  completed: 'Alhamdulillah — Thank you for blessing our union!',
};

const Countdown = ({ targetDate, rukhsatiDate, walimahDate }) => {
  const [state, setState] = useState(() =>
    computeCountdown(targetDate, rukhsatiDate, walimahDate)
  );

  useEffect(() => {
    const t = setInterval(() => {
      setState(computeCountdown(targetDate, rukhsatiDate, walimahDate));
    }, 1000);
    return () => clearInterval(t);
  }, [targetDate, rukhsatiDate, walimahDate]);

  const { timeLeft, phase } = state;

  if (phase !== 'countdown') {
    return (
      <p
        className="font-serif italic text-center px-3"
        style={{ color: 'rgba(212,175,55,0.85)', fontSize: '1.1rem' }}
      >
        {PHASE_MESSAGES[phase]}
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

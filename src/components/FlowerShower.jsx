// Pure CSS GPU-composited flower & rose petal shower for the revealed invitation.
// Uses static module-level configs and transform/opacity-only CSS keyframes so
// mobile & iOS Safari stay smooth at 60fps with zero React re-renders.

const PETAL_THEMES = [
  { fill: 'url(#petalRose)', stroke: 'rgba(245, 230, 163, 0.25)' },
  { fill: 'url(#petalGold)', stroke: 'rgba(255, 245, 210, 0.3)' },
  { fill: 'url(#petalIvory)', stroke: 'rgba(212, 175, 55, 0.28)' },
  { fill: 'url(#petalCrimson)', stroke: 'rgba(245, 230, 163, 0.2)' },
];

const PETALS = [
  { left: 4, size: 14, duration: 11.5, delay: -2.0, sway: 28, rotMid: 140, rotEnd: 310, opacity: 0.62, theme: 0, variant: 0, desktopOnly: false },
  { left: 11, size: 11, duration: 13.8, delay: -7.5, sway: -24, rotMid: -160, rotEnd: -340, opacity: 0.55, theme: 1, variant: 1, desktopOnly: false },
  { left: 18, size: 15, duration: 12.2, delay: -4.2, sway: 32, rotMid: 185, rotEnd: 370, opacity: 0.58, theme: 3, variant: 0, desktopOnly: false },
  { left: 26, size: 12, duration: 14.6, delay: -9.8, sway: -20, rotMid: -130, rotEnd: -290, opacity: 0.50, theme: 2, variant: 1, desktopOnly: false },
  { left: 34, size: 13, duration: 10.8, delay: -1.3, sway: 22, rotMid: 155, rotEnd: 330, opacity: 0.60, theme: 0, variant: 1, desktopOnly: false },
  { left: 43, size: 11, duration: 13.0, delay: -5.7, sway: -26, rotMid: -175, rotEnd: -355, opacity: 0.52, theme: 1, variant: 0, desktopOnly: false },
  { left: 53, size: 15, duration: 12.6, delay: -10.4, sway: 30, rotMid: 145, rotEnd: 320, opacity: 0.62, theme: 3, variant: 0, desktopOnly: false },
  { left: 62, size: 12, duration: 14.2, delay: -3.1, sway: -28, rotMid: -150, rotEnd: -315, opacity: 0.54, theme: 2, variant: 1, desktopOnly: false },
  { left: 71, size: 14, duration: 11.2, delay: -6.4, sway: 25, rotMid: 170, rotEnd: 345, opacity: 0.60, theme: 0, variant: 0, desktopOnly: false },
  { left: 79, size: 11, duration: 13.4, delay: -8.9, sway: -22, rotMid: -140, rotEnd: -300, opacity: 0.52, theme: 1, variant: 1, desktopOnly: false },
  { left: 87, size: 15, duration: 12.0, delay: -0.6, sway: 24, rotMid: 165, rotEnd: 335, opacity: 0.58, theme: 3, variant: 1, desktopOnly: false },
  { left: 94, size: 12, duration: 14.8, delay: -11.2, sway: -26, rotMid: -165, rotEnd: -345, opacity: 0.55, theme: 2, variant: 0, desktopOnly: false },
  // Extra petals on wider tablet/desktop screens
  { left: 8, size: 13, duration: 13.2, delay: -5.0, sway: 20, rotMid: 150, rotEnd: 325, opacity: 0.50, theme: 2, variant: 0, desktopOnly: true },
  { left: 22, size: 14, duration: 11.9, delay: -8.1, sway: -30, rotMid: -155, rotEnd: -330, opacity: 0.56, theme: 0, variant: 1, desktopOnly: true },
  { left: 39, size: 12, duration: 14.4, delay: -2.8, sway: 26, rotMid: 175, rotEnd: 360, opacity: 0.48, theme: 1, variant: 0, desktopOnly: true },
  { left: 58, size: 14, duration: 11.6, delay: -6.9, sway: -24, rotMid: -145, rotEnd: -310, opacity: 0.55, theme: 3, variant: 1, desktopOnly: true },
  { left: 75, size: 13, duration: 13.6, delay: -3.9, sway: 28, rotMid: 160, rotEnd: 340, opacity: 0.52, theme: 0, variant: 0, desktopOnly: true },
  { left: 90, size: 11, duration: 12.4, delay: -9.3, sway: -20, rotMid: -170, rotEnd: -350, opacity: 0.50, theme: 1, variant: 1, desktopOnly: true },
];

const FlowerShower = () => (
  <div
    className="flower-shower fixed inset-0 z-[5] pointer-events-none overflow-hidden"
    aria-hidden="true"
  >
    {/* Shared SVG gradient definitions for all petals */}
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="petalRose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C94B6A" />
          <stop offset="65%" stopColor="#8F223E" />
          <stop offset="100%" stopColor="#581224" />
        </linearGradient>
        <linearGradient id="petalCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B83B5E" />
          <stop offset="100%" stopColor="#6A1930" />
        </linearGradient>
        <linearGradient id="petalGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6A3" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8B6914" />
        </linearGradient>
        <linearGradient id="petalIvory" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF3E3" />
          <stop offset="100%" stopColor="#D8C297" />
        </linearGradient>
      </defs>
    </svg>

    {PETALS.map((p, i) => {
      const theme = PETAL_THEMES[p.theme];
      return (
        <span
          key={i}
          className={`flower-petal ${p.desktopOnly ? 'hidden md:block' : 'block'}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.25)}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--sway-x': `${p.sway}px`,
            '--rot-mid': `${p.rotMid}deg`,
            '--rot-end': `${p.rotEnd}deg`,
            '--petal-opacity': p.opacity,
          }}
        >
          <svg
            viewBox="0 0 24 30"
            width="100%"
            height="100%"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {p.variant === 0 ? (
              <path
                d="M12 1C18.5 5 22.5 12 21.5 19.5C20.7 25 16.5 29 12 29C7.5 29 3.3 25 2.5 19.5C1.5 12 5.5 5 12 1Z"
                fill={theme.fill}
                stroke={theme.stroke}
                strokeWidth="0.7"
              />
            ) : (
              <path
                d="M12 5C14.5 1.5 20.5 2.5 22 9C23.5 15.5 18 26.5 12 28.5C6 26.5 0.5 15.5 2 9C3.5 2.5 9.5 1.5 12 5Z"
                fill={theme.fill}
                stroke={theme.stroke}
                strokeWidth="0.7"
              />
            )}
          </svg>
        </span>
      );
    })}
  </div>
);

export default FlowerShower;

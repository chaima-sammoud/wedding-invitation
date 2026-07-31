export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gold-deep)" />
          <stop offset="45%" stopColor="var(--gold-light)" />
          <stop offset="100%" stopColor="var(--gold)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#mg)" strokeWidth="1.2">
        <circle cx="100" cy="105" r="62" opacity="0.6" />
        <circle cx="100" cy="105" r="55" opacity="0.35" />
        <path d="M78 43 L86 33 L94 43 L102 31 L110 43 L118 33 L126 43" strokeWidth="1.6" />
        <path d="M78 43 h48" strokeWidth="1.6" />
        <path d="M62 150 q38 22 76 0" opacity="0.7" />
        <path d="M62 150 q-6 -14 4 -22" opacity="0.7" />
        <path d="M138 150 q6 -14 -4 -22" opacity="0.7" />
      </g>
      <text
        x="100"
        y="122"
        textAnchor="middle"
        fill="url(#mg)"
        fontFamily="Cinzel, serif"
        fontSize="46"
        letterSpacing="4"
      >
        E A
      </text>
      <text
        x="100"
        y="122"
        textAnchor="middle"
        fill="var(--gold)"
        fontFamily="Cinzel, serif"
        fontSize="46"
        opacity="0.25"
      >
        |
      </text>
    </svg>
  );
}

// A custom-drawn crest, standing in for a school logo. Built from an open
// book + ascending rays motif rather than a generic shield-and-laurel.
// Used small in the header/footer, large in the hero.

export default function Emblem({ className = "", tone = "gold" }) {
  const toneMap = { gold: "#D4AF37", paper: "#FAF9F6", navy: "#041E42" };
  const stroke = toneMap[tone] || toneMap.gold;
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Abhinav Academy emblem"
    >
      <circle cx="60" cy="60" r="58" stroke={stroke} strokeWidth="1" opacity="0.45" />
      <circle cx="60" cy="60" r="50" stroke={stroke} strokeWidth="1" opacity="0.7" />

      {/* Open book, simplified to clean geometric strokes */}
      <path
        d="M60 44 C52 40 40 38 30 40 V78 C40 76 52 78 60 82 C68 78 80 76 90 78 V40 C80 38 68 40 60 44 Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M60 44 V82" stroke={stroke} strokeWidth="2" />

      {/* Ascending rays above the book — growth / aspiration */}
      <path d="M60 36 V24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M48 38 L43 28" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M72 38 L77 28" stroke={stroke} strokeWidth="2" strokeLinecap="round" />

      {/* Base hairline */}
      <path d="M38 94 H82" stroke={stroke} strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

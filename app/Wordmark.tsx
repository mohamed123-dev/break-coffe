export default function Wordmark() {
  return (
    <svg className="wordmark" aria-hidden="true" viewBox="0 0 310 94">
      <g
        fill="currentColor"
        fontFamily="Italiana, Georgia, serif"
        fontSize="73"
        letterSpacing="3"
      >
        <text x="1" y="64">
          M
        </text>
        <text x="118" y="64" textLength="190" lengthAdjust="spacingAndGlyphs">
          ZART
        </text>
      </g>
      <g fill="var(--gold)">
        <ellipse
          cx="89"
          cy="37"
          rx="22"
          ry="28"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
        />
        <ellipse cx="89" cy="37" rx="18.8" ry="24.5" />
        <path
          fill="var(--accent-ink)"
          d="M78 51 Q89 47 85 42 Q80 41 81 36 L78 35 82 29 Q81 19 92 20 C101 20 103 30 98 33 Q104 38 98 41 L102 46 96 45 Q89 41 92 47 L98 53 Q89 62 78 51"
        />
        <path d="M81 25 Q93 13 99 26 Q92 24 94 31 Q89 26 81 25 M92 31a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M92 38a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
        <g fill="none" stroke="var(--gold)" strokeWidth="1.7">
          <path d="M4 74H109 C131 74 123 94 115 87 C109 81 122 72 136 73 C155 74 144 91 137 83 Q135 79 141 79 M306 74H201 C179 74 187 94 195 87 C201 81 188 72 174 73 C155 74 166 91 173 83 Q175 79 169 79" />
        </g>
        <path d="M155 71l5 8-5 8-5-8z" />
        <g
          fontFamily="sans-serif"
          fontSize="10"
          letterSpacing="7"
          textAnchor="middle"
        >
          <text x="55" y="90">
            COFFEE
          </text>
          <text x="260" y="90">
            LOUNGE
          </text>
        </g>
      </g>
    </svg>
  );
}

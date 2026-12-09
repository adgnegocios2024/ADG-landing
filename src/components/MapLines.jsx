const verticais = Array.from({ length: 24 }, (_, i) => -300 + i * 86);
const horizontais = Array.from({ length: 18 }, (_, i) => -260 + i * 78);

// Malha de ruas: a textura de fundo que abre e fecha a página.
export default function MapLines({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      className={className}
    >
      <g transform="rotate(-14 600 400)" strokeWidth="1.25">
        {verticais.map((x, i) => (
          <line
            key={x}
            x1={x}
            y1="-400"
            x2={x}
            y2="1200"
            strokeDasharray={i % 3 === 0 ? undefined : '280 40 170 60'}
            strokeDashoffset={i * 73}
          />
        ))}
        {horizontais.map((y, i) => (
          <line
            key={y}
            x1="-400"
            y1={y}
            x2="1600"
            y2={y}
            strokeDasharray={i % 4 === 0 ? undefined : '340 50 210 44'}
            strokeDashoffset={i * 91}
          />
        ))}
      </g>
      <g strokeWidth="7" strokeLinecap="round">
        <path d="M-20 640 C 200 560, 360 660, 560 520 S 900 280, 1220 340" />
        <path d="M170 -20 C 230 160, 130 340, 260 490 S 430 720, 380 820" />
        <path d="M790 -20 C 730 130, 840 270, 790 430 S 860 700, 980 820" />
      </g>
    </svg>
  );
}

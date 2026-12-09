// Interior ilustrado usado nos mockups de Tour 360°. Emenda perfeitamente nas bordas.
export function CenaPanorama({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block aspect-[3/1] h-full shrink-0 ${className}`}
    >
      <rect width="1200" height="400" fill="#f3eadc" />
      <rect width="1200" height="46" fill="#e6dccb" />

      <rect y="300" width="1200" height="100" fill="#b4825a" />
      {Array.from({ length: 14 }, (_, i) => (
        <line key={i} x1={i * 100} y1="300" x2={i * 100 - 60} y2="400" stroke="#9a6c48" strokeWidth="2" />
      ))}
      <line x1="0" y1="334" x2="1200" y2="334" stroke="#9a6c48" strokeWidth="1.5" />
      <line x1="0" y1="370" x2="1200" y2="370" stroke="#9a6c48" strokeWidth="1.5" />
      <rect y="292" width="1200" height="8" fill="#dcd0bd" />

      {/* Janela */}
      <rect x="50" y="90" width="270" height="180" fill="#fff" />
      <rect x="60" y="100" width="250" height="160" fill="#bfe6f7" />
      <path d="M60 260V210H95V180H135V220H175V165H215V205H260V190H310V260Z" fill="#8fbfd9" />
      <rect x="183" y="100" width="6" height="160" fill="#fff" />

      {/* Planta */}
      <path d="M345 300l-12-46h48l-12 46z" fill="#c8694a" />
      <path d="M357 254C330 225 322 190 332 165C352 190 360 225 357 254Z" fill="#3c9a5f" />
      <path d="M357 254C385 230 396 200 390 170C368 195 356 225 357 254Z" fill="#4fb273" />
      <path d="M357 254C350 215 356 175 370 148C382 185 374 225 357 254Z" fill="#2f8250" />

      {/* Recepção */}
      <rect x="420" y="46" width="320" height="246" fill="#1c8f85" />
      <text
        x="580"
        y="118"
        textAnchor="middle"
        fill="#fff"
        fontSize="32"
        fontWeight="700"
        letterSpacing="3"
        fontFamily="inherit"
      >
        SUA EMPRESA
      </text>
      {[490, 580, 670].map((x) => (
        <g key={x}>
          <line x1={x} y1="46" x2={x} y2="150" stroke="#2b2438" strokeWidth="2" />
          <path d={`M${x - 20} 172a20 22 0 0 1 40 0z`} fill="#2b2438" />
          <ellipse cx={x} cy="173" rx="16" ry="4" fill="#ffe9a8" />
        </g>
      ))}
      <rect x="450" y="212" width="260" height="96" rx="4" fill="#fbf7ef" />
      <rect x="440" y="202" width="280" height="14" rx="3" fill="#a8744a" />
      <rect x="470" y="232" width="220" height="56" rx="3" fill="#efe6d6" />

      {/* Quadro e sofá */}
      <rect x="800" y="96" width="150" height="104" fill="#fff" />
      <rect x="810" y="106" width="130" height="84" fill="#6d48dc" />
      <circle cx="852" cy="146" r="22" fill="#ffc94d" />
      <path d="M810 190L872 130L940 190Z" fill="#19c9b7" />
      <rect x="770" y="232" width="220" height="60" rx="16" fill="#e8705f" />
      <rect x="760" y="254" width="240" height="44" rx="14" fill="#d95f50" />
      <rect x="782" y="296" width="12" height="14" fill="#5b4030" />
      <rect x="966" y="296" width="12" height="14" fill="#5b4030" />

      {/* Porta */}
      <rect x="1042" y="92" width="116" height="210" fill="#fff" />
      <rect x="1052" y="102" width="96" height="198" fill="#8a5a3a" />
      <circle cx="1066" cy="208" r="5" fill="#f2cf74" />
    </svg>
  );
}

// Duas cópias lado a lado + translateX(-50%) = giro sem emenda.
export function PanoramaAnimado() {
  return (
    <div className="absolute inset-y-0 left-0 flex w-max animate-pan">
      <CenaPanorama />
      <CenaPanorama />
    </div>
  );
}

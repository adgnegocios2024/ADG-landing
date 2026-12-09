import { useId } from 'react';

const ARCO = 'M12 64 A48 48 0 0 1 108 64';
const SUAVE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

// Medidor "Força do Perfil", o elemento recorrente nas artes da ADG.
export default function Gauge({ value, className = '', valueClassName = '' }) {
  const gradienteId = `medidor${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const cheio = value >= 100;

  return (
    <div className={`flex flex-col items-center ${className}`} role="img" aria-label={`Força do perfil: ${value}%`}>
      <svg viewBox="0 0 120 74" className="block w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradienteId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--color-neon)' }} />
            <stop offset="1" style={{ stopColor: 'var(--color-ouro)' }} />
          </linearGradient>
        </defs>
        <path d={ARCO} fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="11" strokeLinecap="round" />
        <path
          d={ARCO}
          fill="none"
          pathLength="100"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={`${value} 100`}
          style={{
            stroke: cheio ? `url(#${gradienteId})` : 'var(--color-coral)',
            transition: `stroke-dasharray 1.3s ${SUAVE}`,
          }}
        />
        <g
          style={{
            transformOrigin: '60px 64px',
            transform: `rotate(${(value / 100) * 180 - 90}deg)`,
            transition: `transform 1.3s ${SUAVE}`,
          }}
        >
          <path d="M57.6 64 L60 24 L62.4 64 Z" fill="currentColor" />
        </g>
        <circle cx="60" cy="64" r="6.5" fill="currentColor" />
      </svg>
      <span
        aria-hidden="true"
        className={`medidor-valor font-extrabold leading-none ${cheio ? 'text-ouro' : 'text-coral'} ${valueClassName}`}
        style={{ '--pct': value }}
      />
    </div>
  );
}

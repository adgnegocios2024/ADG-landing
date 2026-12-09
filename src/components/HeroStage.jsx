import { useEffect, useState } from 'react';
import { CornerUpRight, Crown, Globe, Lock, LockOpen, MapPin, Phone, Star } from 'lucide-react';
import Gauge from './Gauge';
import { CenaPanorama, PanoramaAnimado } from './Panorama';
import { WhatsAppIcon } from './ui';

// Todas as medidas internas usam cqw (largura do palco), então o mockup
// escala por inteiro do celular ao desktop.

const ENTRADA = 'transition duration-700 ease-out';

function MapaMiniatura() {
  return (
    <svg viewBox="0 0 224 68" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="224" height="68" fill="#e9efe3" />
      <path d="M0 52C40 40 60 66 110 58S190 30 224 44V68H0Z" fill="#b5dff2" />
      <rect x="150" y="-6" width="60" height="28" rx="8" fill="#c5e6b4" />
      <g stroke="#fff" strokeWidth="5" fill="none">
        <path d="M-4 24H228" />
        <path d="M60-4L46 72" />
        <path d="M134-4L126 72" />
      </g>
      <path d="M57 24H112" stroke="#16b3a3" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function CartaoPerfil({ destravado }) {
  const acoes = [
    { Icone: CornerUpRight, rotulo: 'Rotas' },
    { Icone: Phone, rotulo: 'Ligar' },
    { Icone: Globe, rotulo: 'Site' },
  ];

  return (
    <div
      className={`absolute left-0 top-[33cqw] z-20 w-[56cqw] overflow-hidden rounded-[3.4cqw] bg-white text-roxo-950 shadow-[0_3cqw_9cqw_rgba(8,0,40,0.6)] ${ENTRADA} ${
        destravado ? '' : 'translate-x-[22cqw] -translate-y-[17cqw] scale-[1.14]'
      }`}
    >
      <div
        className={`flex items-center gap-[1.4cqw] px-[3cqw] py-[1.7cqw] text-[3.1cqw] font-bold transition-colors duration-500 ${
          destravado ? 'bg-roxo-950 text-neon' : 'bg-coral text-roxo-950'
        }`}
      >
        {destravado ? <LockOpen className="size-[3.7cqw]" /> : <Lock className="size-[3.7cqw]" />}
        {destravado ? 'Perfil 100% otimizado' : 'Perfil bloqueado'}
      </div>

      <div className={`relative h-[16cqw] transition-[filter] duration-700 ${destravado ? '' : 'grayscale'}`}>
        <MapaMiniatura />
        <div className="absolute left-1/2 top-[1.4cqw] flex -translate-x-1/2 flex-col items-center">
          <Crown
            className={`-mb-[0.4cqw] size-[4.4cqw] fill-ouro text-[#b97f06] transition duration-500 delay-500 ${
              destravado ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          />
          <MapPin className="size-[8.4cqw] fill-[#ea4a3f] text-white" strokeWidth={1.6} />
        </div>
      </div>

      <div className="px-[3cqw] pb-[3cqw] pt-[2.2cqw]">
        <p className="text-[4.6cqw] font-bold leading-tight">Sua Empresa</p>
        <div className="mt-[0.7cqw] flex h-[4cqw] items-center gap-[0.5cqw] text-[3.1cqw] font-semibold">
          {destravado ? (
            <>
              <span className="mr-[0.6cqw]">5,0</span>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-[3.1cqw] fill-ouro text-ouro" />
              ))}
            </>
          ) : (
            <span className="text-[#c22c23]">Não aparece nas buscas</span>
          )}
        </div>

        <div className={`mt-[1.9cqw] flex justify-between transition duration-500 ${destravado ? '' : 'opacity-35 grayscale'}`}>
          {acoes.map(({ Icone, rotulo }) => (
            <span key={rotulo} className="flex w-[14cqw] flex-col items-center gap-[0.5cqw] text-[2.6cqw] font-semibold">
              <span className="flex size-[7.4cqw] items-center justify-center rounded-full bg-roxo-700 text-white">
                <Icone className="size-[3.7cqw]" />
              </span>
              {rotulo}
            </span>
          ))}
        </div>

        <div className="mt-[2cqw] flex items-center gap-[3cqw] rounded-[2.2cqw] bg-roxo-950 px-[3cqw] py-[1.5cqw] text-white">
          <Gauge value={destravado ? 100 : 12} className="w-[17cqw] shrink-0" valueClassName="-mt-[0.3cqw] text-[3.8cqw]" />
          <p className="text-[3.1cqw] font-semibold leading-tight">Força do perfil</p>
        </div>
      </div>
    </div>
  );
}

function JanelaSite({ destravado }) {
  return (
    <div
      className={`absolute right-0 top-0 z-10 w-[86cqw] overflow-hidden rounded-[2.2cqw] bg-white text-roxo-950 shadow-[0_2cqw_7cqw_rgba(8,0,40,0.55)] ${ENTRADA} delay-100 ${
        destravado ? 'opacity-100' : 'translate-y-[5cqw] scale-[0.96] opacity-0'
      }`}
    >
      <div className="flex items-center gap-[0.9cqw] bg-[#ddd8ea] px-[2.2cqw] py-[1.3cqw]">
        <span className="size-[1.5cqw] rounded-full bg-[#ea4a3f]" />
        <span className="size-[1.5cqw] rounded-full bg-[#f2c94c]" />
        <span className="size-[1.5cqw] rounded-full bg-[#34c26b]" />
        <span className="ml-[1.4cqw] flex-1 rounded-full bg-white px-[2.2cqw] py-[0.5cqw] text-[2.4cqw] font-medium leading-none">
          suaempresa.com.br
        </span>
      </div>
      <div className="relative h-[44cqw] overflow-hidden bg-roxo-100">
        {/* Enquadra a recepção da cena, com a placa inteira visível acima do celular. */}
        <div className="absolute inset-y-0 right-0 w-[36cqw] overflow-hidden">
          <CenaPanorama className="-ml-[46cqw]" />
        </div>
        <div className="absolute inset-y-0 left-0 w-[50cqw] bg-roxo-100 px-[3.4cqw] pt-[2.4cqw]">
          <p className="text-[4.5cqw] font-extrabold leading-[1.08]">Seu próximo cliente começa aqui</p>
          <span className="mt-[1.8cqw] inline-flex items-center gap-[0.9cqw] rounded-[1.4cqw] bg-neon px-[2.2cqw] py-[1.2cqw] text-[2.5cqw] font-bold">
            <WhatsAppIcon className="size-[3cqw]" />
            Chamar no WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
}

function CelularTour({ destravado }) {
  return (
    <div
      className={`absolute right-0 top-[23cqw] z-30 aspect-[9/19] w-[33cqw] rounded-[5cqw] bg-[#0c0722] p-[1.1cqw] shadow-[0_3cqw_9cqw_rgba(8,0,40,0.7)] ring-1 ring-white/25 ${ENTRADA} delay-200 ${
        destravado ? 'opacity-100' : 'translate-x-[6cqw] translate-y-[4cqw] opacity-0'
      }`}
    >
      <div className="relative size-full overflow-hidden rounded-[4cqw]">
        <PanoramaAnimado />
        <div className="absolute inset-x-0 top-0 flex justify-center bg-linear-to-b from-black/45 to-transparent pb-[6cqw] pt-[3.4cqw]">
          <span className="rounded-full bg-roxo-950 px-[2.2cqw] py-[0.9cqw] text-[3cqw] font-extrabold leading-none text-ouro ring-1 ring-ouro/60">
            Tour 360°
          </span>
        </div>
        <span className="absolute bottom-[7cqw] left-1/2 flex size-[6.4cqw] -translate-x-1/2 items-center justify-center" aria-hidden="true">
          <span className="absolute inset-0 animate-pulso rounded-full bg-white/70" />
          <span className="size-[3.6cqw] rounded-full border-[0.6cqw] border-white bg-turquesa" />
        </span>
      </div>
    </div>
  );
}

export default function HeroStage() {
  const [destravado, setDestravado] = useState(false);
  const [controlado, setControlado] = useState(false);

  useEffect(() => {
    if (controlado) return undefined;
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setDestravado(true), semMovimento ? 0 : 1400);
    return () => clearTimeout(timer);
  }, [controlado]);

  const escolher = (valor) => {
    setControlado(true);
    setDestravado(valor);
  };

  const opcoes = [
    { valor: false, rotulo: 'Bloqueado' },
    { valor: true, rotulo: 'Destravado' },
  ];

  return (
    <div className="mx-auto w-full max-w-[36rem]">
      <div
        role="img"
        aria-label="Mockup de um perfil bloqueado no Google que se transforma em Google Maps 100% otimizado, Tour Virtual 360° no celular e Landing Page profissional no computador."
        className="@container relative aspect-[1/1.06] w-full"
      >
        <div
          aria-hidden="true"
          className="absolute inset-[-8%] rounded-full bg-[radial-gradient(closest-side,rgba(31,227,207,0.2),transparent)]"
        />
        <JanelaSite destravado={destravado} />
        <CartaoPerfil destravado={destravado} />
        <CelularTour destravado={destravado} />
      </div>

      <div
        role="group"
        aria-label="Comparar o perfil antes e depois"
        className="relative mx-auto mt-5 flex w-fit rounded-full bg-roxo-950/80 p-1 ring-1 ring-white/15"
      >
        {opcoes.map(({ valor, rotulo }) => {
          const ativo = destravado === valor;
          const corAtiva = valor ? 'bg-neon text-roxo-950' : 'bg-coral text-roxo-950';
          return (
            <button
              key={rotulo}
              type="button"
              aria-pressed={ativo}
              onClick={() => escolher(valor)}
              className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold transition-colors duration-300 ${
                ativo ? corAtiva : 'text-roxo-200 hover:text-white'
              }`}
            >
              {rotulo}
            </button>
          );
        })}
      </div>
    </div>
  );
}

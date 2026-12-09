import { useEffect, useRef } from 'react';
import { ArrowRight, Check, CornerUpRight, Crown, Hand, MessageCircle, Phone, Star } from 'lucide-react';
import { servicos } from '../content';
import Gauge from './Gauge';
import { CenaPanorama } from './Panorama';
import { Container, SectionTitle, WhatsAppIcon } from './ui';

const destaques = {
  coral: { foco: 'text-coral', check: 'text-coral' },
  neon: { foco: 'text-neon', check: 'text-neon' },
  ouro: { foco: 'text-ouro', check: 'text-ouro' },
  turquesa: { foco: 'text-turquesa', check: 'text-turquesa' },
};

function CartaoServico({ servico, destaque, visual, className = '', layoutClassName = 'flex-col' }) {
  const cores = destaques[destaque];
  return (
    <article className={`flex overflow-hidden rounded-3xl bg-roxo-900 ring-1 ring-white/10 ${layoutClassName} ${className}`}>
      {visual}
      <div className="flex-1 p-5 sm:p-7">
        <h3 className="text-[1.45rem] font-bold leading-tight sm:text-2xl">{servico.titulo}</h3>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-roxo-200">
          <span className={`font-bold ${cores.foco}`}>Foco:</span> {servico.foco}
        </p>
        <ul className="mt-4 space-y-2.5">
          {servico.solucoes.map((solucao) => (
            <li key={solucao} className="flex gap-2.5 text-[1.05rem] leading-snug text-white">
              <Check aria-hidden="true" strokeWidth={3} className={`mt-0.5 size-5 shrink-0 ${cores.check}`} />
              {solucao}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Palco({ className = '', children }) {
  return <div className={`relative flex items-center justify-center bg-roxo-800 ${className}`}>{children}</div>;
}

function TrocaDeStatus({ de, para }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold">
      <span className="flex-1 rounded-lg bg-coral/15 px-2.5 py-2 text-center text-coral line-through decoration-coral/70">{de}</span>
      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-roxo-300" />
      <span className="flex-1 rounded-lg bg-neon/15 px-2.5 py-2 text-center text-neon">{para}</span>
    </div>
  );
}

function VisualCrise() {
  return (
    <Palco className="min-h-44 p-5 sm:p-7">
      <div aria-hidden="true" className="w-full max-w-sm space-y-2.5">
        <TrocaDeStatus de="Suspenso" para="Reativado" />
        <TrocaDeStatus de="Duplicado" para="Unificado" />
        <TrocaDeStatus de="Sem acesso" para="Recuperado" />
      </div>
    </Palco>
  );
}

function Estrelas() {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-3.5 fill-ouro text-ouro" />
      ))}
    </span>
  );
}

function VisualMaps() {
  return (
    <Palco className="min-h-44 gap-3 p-5 sm:gap-8 sm:p-7">
      <ol aria-hidden="true" className="min-w-0 max-w-xs flex-1 space-y-2">
        <li className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-roxo-950">
          <Crown className="size-6 shrink-0 fill-ouro text-[#b97f06]" />
          <span className="min-w-0">
            <span className="block text-[0.95rem] font-bold leading-tight">Sua Empresa</span>
            <Estrelas />
          </span>
        </li>
        <li className="rounded-xl bg-white/10 px-3 py-2 text-sm text-roxo-300">Concorrente</li>
        <li className="rounded-xl bg-white/5 px-3 py-2 text-sm text-roxo-300/70">Concorrente</li>
      </ol>
      <Gauge value={100} className="w-28 shrink-0 sm:w-36" valueClassName="-mt-1 text-2xl sm:text-3xl" />
    </Palco>
  );
}

function VisualTour() {
  const trilhaRef = useRef(null);
  const ultimoX = useRef(null);

  // Começa com a recepção centralizada, na cópia do meio.
  useEffect(() => {
    const trilha = trilhaRef.current;
    trilha.scrollLeft = (trilha.scrollWidth / 3) * 1.483 - trilha.clientWidth / 2;
  }, []);

  // Três cópias da cena: perto de uma ponta, o scroll salta uma cópia inteira
  // (visualmente idêntica), então o giro nunca termina.
  const darAVolta = () => {
    const trilha = trilhaRef.current;
    const copia = trilha.scrollWidth / 3;
    if (trilha.scrollLeft < copia * 0.5) trilha.scrollLeft += copia;
    else if (trilha.scrollLeft > copia * 1.5) trilha.scrollLeft -= copia;
  };

  // No toque o scroll nativo já resolve; o arrasto manual é só para mouse.
  const iniciar = (e) => {
    if (e.pointerType !== 'mouse') return;
    ultimoX.current = e.clientX;
    trilhaRef.current.setPointerCapture(e.pointerId);
  };
  const mover = (e) => {
    if (ultimoX.current === null) return;
    trilhaRef.current.scrollLeft -= e.clientX - ultimoX.current;
    ultimoX.current = e.clientX;
  };
  const soltar = () => {
    ultimoX.current = null;
  };

  return (
    <div className="relative h-52 bg-roxo-800 sm:h-60">
      <div
        ref={trilhaRef}
        role="region"
        aria-label="Exemplo de Tour 360°. Arraste para olhar em volta."
        tabIndex={0}
        onScroll={darAVolta}
        onPointerDown={iniciar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        className="sem-scrollbar flex h-full cursor-grab select-none overflow-x-auto active:cursor-grabbing"
      >
        <CenaPanorama />
        <CenaPanorama />
        <CenaPanorama />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-roxo-950 px-3 py-1.5 text-sm font-extrabold leading-none text-ouro ring-1 ring-ouro/60">
        360°
      </span>
      <span className="pointer-events-none absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-roxo-950/85 px-3.5 py-2 text-sm font-medium text-white">
        <Hand aria-hidden="true" className="size-4 text-turquesa" />
        Arraste para olhar em volta
      </span>
    </div>
  );
}

function VisualSites() {
  return (
    <Palco className="min-h-52 p-5 sm:min-h-60 sm:p-7">
      <div aria-hidden="true" className="w-full max-w-xs overflow-hidden rounded-xl bg-white text-roxo-950 shadow-xl">
        <div className="flex items-center gap-1.5 bg-[#ddd8ea] px-3 py-2">
          <span className="size-2 rounded-full bg-[#ea4a3f]" />
          <span className="size-2 rounded-full bg-[#f2c94c]" />
          <span className="size-2 rounded-full bg-[#34c26b]" />
          <span className="ml-2 flex-1 rounded-full bg-white px-3 py-0.5 text-xs">suaempresa.com.br</span>
        </div>
        <div className="p-4">
          <p className="text-lg font-extrabold leading-tight">Agende sua visita hoje</p>
          <div className="mt-2.5 h-2 w-4/5 rounded-full bg-roxo-100" />
          <div className="mt-1.5 h-2 w-3/5 rounded-full bg-roxo-100" />
          <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-neon px-3 py-2 text-[0.8rem] font-bold">
            <WhatsAppIcon className="size-4" />
            Chamar no WhatsApp
          </span>
        </div>
      </div>
    </Palco>
  );
}

function VisualAds() {
  const acoes = [
    { Icone: Phone, rotulo: 'Ligar' },
    { Icone: CornerUpRight, rotulo: 'Rotas' },
    { Icone: MessageCircle, rotulo: 'Mensagem' },
  ];
  return (
    <Palco className="min-h-48 p-5 sm:p-7 lg:w-1/2 lg:shrink-0">
      <div aria-hidden="true" className="w-full max-w-md rounded-2xl bg-white p-4 text-roxo-950 shadow-xl sm:p-5">
        <p className="text-xs font-bold">Patrocinado</p>
        <p className="mt-1 text-xl font-bold leading-tight">Sua Empresa</p>
        <p className="mt-0.5 text-sm text-roxo-800">Aberto agora · perto de você</p>
        <div className="mt-3.5 flex gap-1.5 sm:gap-2">
          {acoes.map(({ Icone, rotulo }) => (
            <span
              key={rotulo}
              className="flex flex-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-roxo-100 px-2.5 py-2 text-[0.8rem] font-semibold text-roxo-700"
            >
              <Icone className="size-3.5 shrink-0" />
              {rotulo}
            </span>
          ))}
        </div>
      </div>
    </Palco>
  );
}

export default function Services() {
  return (
    <section id="solucoes" aria-labelledby="titulo-solucoes" className="pb-16 lg:pb-24">
      <Container>
        <SectionTitle id="titulo-solucoes">As Soluções ADG</SectionTitle>
        <p className="mt-3 text-xl text-roxo-200">Destrave seu negócio no Google e venda mais.</p>

        <div className="mt-9 grid gap-5 lg:grid-cols-12">
          <CartaoServico servico={servicos.crise} destaque="coral" visual={<VisualCrise />} className="lg:col-span-5" />
          <CartaoServico servico={servicos.maps} destaque="neon" visual={<VisualMaps />} className="lg:col-span-7" />
          <CartaoServico servico={servicos.tour} destaque="ouro" visual={<VisualTour />} className="lg:col-span-7" />
          <CartaoServico servico={servicos.sites} destaque="turquesa" visual={<VisualSites />} className="lg:col-span-5" />
          <CartaoServico
            servico={servicos.ads}
            destaque="turquesa"
            visual={<VisualAds />}
            className="lg:col-span-12"
            layoutClassName="flex-col lg:flex-row-reverse lg:items-stretch"
          />
        </div>
      </Container>
    </section>
  );
}

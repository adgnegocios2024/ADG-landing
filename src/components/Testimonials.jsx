import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react';
import { depoimentos, modelosDeDepoimento } from '../content';
import { Container, SectionTitle } from './ui';

const LARGURA_SLIDE = 'w-[72vw] max-w-[17.5rem] shrink-0 snap-start';

function Modelo({ legenda }) {
  return (
    <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-roxo-500 bg-roxo-900 p-6 text-center">
      <ImagePlus aria-hidden="true" className="size-9 text-roxo-300" />
      <p className="mt-3 text-base font-semibold leading-snug">{legenda}</p>
      <p className="mt-2 text-sm text-roxo-300">Print do cliente entra aqui</p>
    </div>
  );
}

function Print({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="aspect-[9/16] w-full rounded-3xl bg-roxo-900 object-contain ring-1 ring-white/10"
    />
  );
}

function BotaoSeta({ rotulo, desabilitado, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      disabled={desabilitado}
      onClick={onClick}
      className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-roxo-800 text-white ring-1 ring-white/15 transition hover:bg-neon hover:text-roxo-950 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-roxo-800 disabled:hover:text-white"
    >
      {children}
    </button>
  );
}

export default function Testimonials() {
  const trilhaRef = useRef(null);
  const [limites, setLimites] = useState({ inicio: true, fim: false });

  const atualizar = () => {
    const trilha = trilhaRef.current;
    const fim = trilha.scrollLeft + trilha.clientWidth >= trilha.scrollWidth - 4;
    setLimites({ inicio: trilha.scrollLeft <= 4, fim });
  };

  useEffect(atualizar, []);

  const passo = (direcao) => {
    const trilha = trilhaRef.current;
    const slide = trilha.firstElementChild;
    trilha.scrollBy({ left: direcao * (slide.offsetWidth + 16) });
  };

  const temPrints = depoimentos.length > 0;

  return (
    <section id="depoimentos" aria-labelledby="titulo-depoimentos" className="border-t border-white/10 bg-roxo-900 py-16 lg:py-24">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionTitle id="titulo-depoimentos">Quem destravou, conta.</SectionTitle>
            <p className="mt-3 max-w-2xl text-[1.08rem] leading-relaxed text-roxo-200 sm:text-xl">
              Recuperações de perfil concluídas, avaliações 5 estrelas e crescimento de visualizações após o{' '}
              <strong className="font-bold text-ouro">Tour 360°</strong>.
            </p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <BotaoSeta rotulo="Depoimento anterior" desabilitado={limites.inicio} onClick={() => passo(-1)}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </BotaoSeta>
            <BotaoSeta rotulo="Próximo depoimento" desabilitado={limites.fim} onClick={() => passo(1)}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </BotaoSeta>
          </div>
        </div>

        <ul
          ref={trilhaRef}
          onScroll={atualizar}
          tabIndex={0}
          aria-label="Prints de mensagens de clientes"
          className="sem-scrollbar -mx-4 mt-9 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
        >
          {temPrints
            ? depoimentos.map((print) => (
                <li key={print.src} className={LARGURA_SLIDE}>
                  <Print {...print} />
                </li>
              ))
            : modelosDeDepoimento.map((legenda, i) => (
                <li key={i} className={LARGURA_SLIDE}>
                  <Modelo legenda={legenda} />
                </li>
              ))}
        </ul>
      </Container>
    </section>
  );
}

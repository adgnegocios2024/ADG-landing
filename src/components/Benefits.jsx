import { ArrowRight, Eye, Navigation, ShieldCheck, Target } from 'lucide-react';
import { beneficios } from '../content';
import { Container, SectionTitle, WhatsAppIcon } from './ui';

const icones = {
  blindagem: { Icone: ShieldCheck, cor: 'text-turquesa' },
  rota: { Icone: Navigation, cor: 'text-turquesa' },
  imersiva: { Icone: Eye, cor: 'text-ouro' },
  conversao: { Icone: Target, cor: 'text-turquesa' },
};

function Etapa({ destaque = false, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.82rem] font-bold sm:gap-1.5 sm:px-5 sm:text-base ${
        destaque ? 'bg-neon text-roxo-950' : 'bg-roxo-800 text-white ring-1 ring-white/15'
      }`}
    >
      {children}
    </span>
  );
}

function Seta() {
  return <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-turquesa sm:size-5" />;
}

export default function Benefits() {
  return (
    <section id="beneficios" aria-labelledby="titulo-beneficios" className="border-y border-white/10 bg-roxo-900">
      <Container className="py-16 lg:py-24">
        <SectionTitle id="titulo-beneficios">O Que Sua Empresa Ganha</SectionTitle>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {beneficios.map(({ id, titulo, texto }) => {
            const { Icone, cor } = icones[id];
            return (
              <li key={id}>
                <Icone aria-hidden="true" strokeWidth={1.75} className={`size-10 ${cor}`} />
                <h3 className="mt-3 text-xl font-bold leading-snug">{titulo}</h3>
                <p className="mt-1.5 text-[1.05rem] leading-relaxed text-roxo-200">{texto}</p>
              </li>
            );
          })}
        </ul>

        <p
          aria-label="O caminho do cliente: Google, Landing Page, WhatsApp."
          className="mt-12 flex flex-wrap items-center justify-center gap-1 sm:gap-3"
        >
          <Etapa>Google</Etapa>
          <Seta />
          <Etapa>Landing Page</Etapa>
          <Seta />
          <Etapa destaque>
            <WhatsAppIcon className="size-4 sm:size-5" />
            WhatsApp
          </Etapa>
        </p>
      </Container>
    </section>
  );
}

import { CalendarX, ShieldAlert, TrendingDown } from 'lucide-react';
import { riscos } from '../content';
import { Container, SectionTitle } from './ui';

const icones = { posicao: TrendingDown, confianca: CalendarX, bloqueio: ShieldAlert };

export default function Problem() {
  return (
    <section aria-labelledby="titulo-problema">
      <Container className="grid gap-8 py-16 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
        <div>
          <SectionTitle id="titulo-problema">Seu perfil do Google está atualizado?</SectionTitle>
          <p className="mt-4 text-xl leading-snug text-roxo-200">
            A importância de manter sua <strong className="font-bold text-white">Ficha do Google</strong> ativa!
          </p>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {riscos.map(({ id, titulo, texto }) => {
            const Icone = icones[id];
            return (
              <li key={id} className="grid grid-cols-[auto_1fr] gap-x-4 py-6">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-coral/15 text-coral">
                  <Icone aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug">{titulo}</h3>
                  <p className="mt-1.5 text-[1.05rem] leading-relaxed text-roxo-200">{texto}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

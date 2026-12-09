import { BadgeCheck, LockOpen, Rotate3d } from 'lucide-react';
import { perfisRecuperados, selos } from '../content';
import Gauge from './Gauge';
import { Container } from './ui';

function Metrica({ destaque, rotulo }) {
  return (
    <div className="flex items-center gap-4 md:justify-center md:px-6">
      <dd className="order-first flex w-24 shrink-0 justify-center">{destaque}</dd>
      <dt className="text-lg font-semibold leading-snug text-white">{rotulo}</dt>
    </div>
  );
}

export default function Authority() {
  return (
    <section aria-label="Resultados e especialidades" className="border-y border-white/10 bg-roxo-900">
      <Container className="py-9 lg:py-11">
        <dl className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          <Metrica
            destaque={
              perfisRecuperados === null ? (
                <LockOpen aria-hidden="true" className="size-14 text-neon" strokeWidth={1.75} />
              ) : (
                <span className="text-[2.6rem] font-extrabold leading-none text-neon">+{perfisRecuperados}</span>
              )
            }
            rotulo="Perfis Recuperados e Destravados"
          />
          <Metrica
            destaque={<Gauge value={100} className="w-24" valueClassName="-mt-1 text-xl" />}
            rotulo="de Força nos Perfis Otimizados"
          />
          <Metrica
            destaque={
              <span className="relative flex flex-col items-center text-ouro">
                <Rotate3d aria-hidden="true" className="size-9" strokeWidth={1.75} />
                <span className="text-[1.65rem] font-extrabold leading-none">360°</span>
              </span>
            }
            rotulo="Ambientes Imersivos"
          />
        </dl>

        <ul className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
          {selos.map((selo) => (
            <li
              key={selo}
              className="inline-flex items-center gap-2 rounded-full bg-ouro/10 px-4 py-2.5 text-[0.95rem] font-medium text-ouro-claro ring-1 ring-ouro/45"
            >
              <BadgeCheck aria-hidden="true" className="size-5 shrink-0 text-ouro" />
              {selo}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { buscasExemplo, setores, whatsappLink } from '../content';
import { Container, SectionTitle } from './ui';

function BarraDeBusca() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setIndice((atual) => (atual + 1) % buscasExemplo.length), 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div aria-hidden="true" className="mt-7 flex items-center gap-3 rounded-full bg-white px-5 py-4 text-roxo-950 shadow-xl">
      <Search className="size-5 shrink-0 text-roxo-700" />
      <span key={indice} className="animate-surgir truncate text-[1.05rem] font-medium">
        {buscasExemplo[indice]}
      </span>
    </div>
  );
}

export default function Audience() {
  return (
    <section id="para-quem" aria-labelledby="titulo-para-quem">
      <Container className="grid gap-10 py-16 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
        <div>
          <SectionTitle id="titulo-para-quem">Para Quem É a ADG?</SectionTitle>
          <p className="mt-3 text-xl text-roxo-200">Atendimento Multissetorial</p>
          <BarraDeBusca />
        </div>

        <div className="space-y-7">
          {setores.map(({ id, titulo, tipos }) => (
            <div key={id}>
              <h3 className="text-xl font-bold">{titulo}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tipos.map((tipo) => (
                  <li key={tipo}>
                    <a
                      href={whatsappLink(`Olá! Atuo com ${tipo.toLowerCase()} e quero destravar meu negócio no Google.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full bg-roxo-800 px-4 text-[0.98rem] font-medium text-roxo-100 ring-1 ring-white/15 transition hover:bg-neon hover:text-roxo-950"
                    >
                      {tipo}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

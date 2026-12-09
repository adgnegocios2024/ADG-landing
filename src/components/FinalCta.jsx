import { contato } from '../content';
import Logo from './Logo';
import MapLines from './MapLines';
import { Container, WhatsAppButton } from './ui';

export default function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative isolate overflow-hidden bg-linear-to-b from-roxo-950 via-roxo-900 to-roxo-700"
    >
      <MapLines className="absolute inset-0 -z-10 size-full text-roxo-500/20" />

      <Container className="py-20 text-center lg:py-28">
        <h2
          id="titulo-contato"
          className="mx-auto max-w-4xl text-[2.2rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl"
        >
          Não deixe a concorrência levar os clientes que estão procurando pelo seu serviço{' '}
          <span className="text-neon">hoje</span>.
        </h2>

        <WhatsAppButton className="mt-9 w-full sm:w-auto">Fale com um especialista agora</WhatsAppButton>

        <p className="mt-7">
          <a
            href={contato.telefoneLink}
            className="inline-block whitespace-nowrap text-[clamp(1.75rem,10vw,2.6rem)] font-extrabold leading-none text-neon transition hover:text-white sm:text-6xl lg:text-7xl"
          >
            {contato.telefone}
          </a>
        </p>

        <div className="mt-14 flex justify-center">
          <Logo />
        </div>
      </Container>
    </section>
  );
}

import HeroStage from './HeroStage';
import MapLines from './MapLines';
import { Container, WhatsAppButton } from './ui';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-roxo-700 via-roxo-900 to-roxo-950">
      <MapLines className="absolute inset-0 -z-10 size-full text-roxo-500/20" />

      <Container className="grid gap-10 pb-14 pt-7 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-10">
        <div>
          <h1 className="text-[2.2rem] font-extrabold leading-[1.17] sm:text-5xl lg:text-[2.9rem] xl:text-[3.3rem]">
            <span className="block">
              Sua empresa <span className="texto-fantasma">invisível</span>,{' '}
              <span className="text-coral">bloqueada</span> ou{' '}
              <span className="underline decoration-coral decoration-wavy decoration-[2.5px] underline-offset-[0.12em] [text-decoration-skip-ink:none]">
                fora do topo
              </span>{' '}
              no Google?
            </span>
            <span className="mt-4 block text-neon">Nós devolvemos seus clientes e aceleramos suas vendas.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-roxo-200 sm:text-xl sm:leading-relaxed">
            Especialistas em recuperação de perfis, otimização{' '}
            <strong className="font-bold text-ouro">100%</strong> no Google Maps, Tour Virtual{' '}
            <strong className="font-bold text-ouro">360°</strong> e criação de Landing Pages de alta conversão para
            profissionais e empresas de todas as áreas.
          </p>

          <WhatsAppButton className="mt-7 w-full sm:w-auto">Destravar Meu Negócio no WhatsApp</WhatsAppButton>
        </div>

        <HeroStage />
      </Container>
    </section>
  );
}

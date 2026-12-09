import { WhatsAppButton } from './ui';

// No celular o botão fica sempre preso ao rodapé da tela.
export default function StickyWhatsApp() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-roxo-950/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <WhatsAppButton tamanho="barra" className="w-full">
        Fale com um especialista agora
      </WhatsAppButton>
    </div>
  );
}

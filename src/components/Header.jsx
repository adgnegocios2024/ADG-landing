import { Phone } from 'lucide-react';
import { contato, mostrarDepoimentos } from '../content';
import Logo from './Logo';
import { Container, WhatsAppButton } from './ui';

const links = [
  { href: '#solucoes', label: 'Soluções' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#para-quem', label: 'Para quem é' },
  ...(mostrarDepoimentos ? [{ href: '#depoimentos', label: 'Depoimentos' }] : []),
];

export default function Header() {
  return (
    <header className="z-40 bg-roxo-700 md:sticky md:top-0">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#topo" aria-label="ADG Consultoria & Marketing, voltar ao início">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[0.95rem] font-medium text-roxo-100 transition hover:text-neon">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={contato.telefoneLink}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-white transition hover:text-neon"
          >
            <Phone aria-hidden="true" className="size-4 text-neon" />
            {contato.telefone}
          </a>
          <div className="hidden md:block">
            <WhatsAppButton tamanho="compacto">WhatsApp</WhatsAppButton>
          </div>
        </div>
      </Container>
    </header>
  );
}

// Todo o texto e os dados editáveis da página ficam aqui.

export const contato = {
  telefone: '(47) 99900-6631',
  telefoneLink: 'tel:+5547999006631',
  whatsappNumero: '5547999006631',
  whatsappMensagem: 'Olá! Vim pelo site e quero destravar meu negócio no Google.',
};

export const whatsappLink = (mensagem = contato.whatsappMensagem) =>
  `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;

// Coloque aqui o número real (ex.: 320 vira "+320").
// Enquanto for null, a página mostra só o ícone, sem inventar número.
export const perfisRecuperados = null;

export const selos = ['Especialista Google Meu Negócio', 'Google Ads Local', 'Desenvolvimento Web'];

export const riscos = [
  {
    id: 'posicao',
    titulo: 'Perda de posição no Maps',
    texto:
      'O algoritmo do Google prioriza perfis ativos. Fichas abandonadas perdem relevância e caem nas buscas locais.',
  },
  {
    id: 'confianca',
    titulo: 'Falta de confiança do cliente',
    texto:
      'Informações divergentes (horários, serviços) e falta de fotos novas afastam consumidores.',
  },
  {
    id: 'bloqueio',
    titulo: 'Risco de bloqueios e erros',
    texto: 'Manter dados atualizados protege seu perfil contra suspensões e erros de indexação.',
  },
];

export const servicos = {
  crise: {
    titulo: 'Gestão de Crise & Recuperação de Perfis',
    foco: 'Para quem está com a vitrine digital parada ou inacessível.',
    solucoes: [
      'Desbloqueio e reversão de suspensões',
      'Unificação de fichas duplicadas',
      'Recuperação de propriedade e acesso de e-mails antigos',
    ],
  },
  maps: {
    titulo: 'Otimização de Elite no Google Maps',
    foco: 'Dominar o topo das buscas orgânicas na sua cidade.',
    solucoes: [
      'SEO Local de especialista',
      'Adequação ao algoritmo',
      'Gestão estratégica de avaliações',
      'Fotos profissionais',
      'Blindagem contra alterações de concorrentes',
    ],
  },
  tour: {
    titulo: 'Tour Virtual 360° Imersivo',
    foco: 'Passar credibilidade máxima e fazer o cliente “entrar” no seu estabelecimento antes mesmo de sair de casa.',
    solucoes: [
      'Captura de fotos panorâmicas em alta definição',
      'Tour interativo integrado diretamente ao Google Maps e Google Street View',
      'Mais engajamento e melhor posição do perfil',
    ],
  },
  sites: {
    titulo: 'Websites & Landing Pages de Alta Conversão',
    foco: 'Transformar visitantes em chamadas no WhatsApp e agendamentos.',
    solucoes: [
      'Sites rápidos, modernos e otimizados para celulares',
      'Estrutura feita para converter o tráfego das buscas locais e campanhas de anúncios',
    ],
  },
  ads: {
    titulo: 'Google Ads Local & Tráfego Pago',
    foco: 'Vendas imediatas e atração de clientes prontos para comprar.',
    solucoes: [
      'Campanhas direcionadas no Google Maps e na rede de pesquisa, focadas em ligações, rotas e mensagens diretas',
    ],
  },
};

export const beneficios = [
  {
    id: 'blindagem',
    titulo: 'Blindagem & Segurança',
    texto: 'Seu perfil protegido contra bloqueios indevidos e edições maliciosas.',
  },
  {
    id: 'rota',
    titulo: 'Precisão Geográfica & Rota',
    texto: 'Facilidade total para o cliente te achar no Waze e Google Maps.',
  },
  {
    id: 'imersiva',
    titulo: 'Experiência Imersiva (360°)',
    texto: 'Destaque visual muito superior ao dos concorrentes locais.',
  },
  {
    id: 'conversao',
    titulo: 'Máxima Conversão',
    texto: 'Um fluxo contínuo do Google para uma Landing Page rápida e direto para o seu WhatsApp.',
  },
];

export const setores = [
  {
    id: 'saude',
    titulo: 'Saúde & Bem-estar',
    tipos: ['Clínicas médicas', 'Clínicas odontológicas', 'Clínicas estéticas', 'Fisioterapia'],
  },
  {
    id: 'gastronomia',
    titulo: 'Gastronomia & Lazer',
    tipos: ['Restaurantes', 'Lanchonetes', 'Bares', 'Pousadas'],
  },
  {
    id: 'servicos',
    titulo: 'Serviços & Varejo',
    tipos: [
      'Oficinas',
      'Lojas físicas',
      'Escritórios de advocacia',
      'Contabilidade',
      'Prestadores de serviços em geral',
    ],
  },
];

export const buscasExemplo = [
  'dentista perto de mim',
  'restaurante aberto agora',
  'oficina mecânica perto de mim',
  'clínica estética perto de mim',
  'contador perto de mim',
  'pousada perto de mim',
];

// Prints reais de clientes. Salve os arquivos em public/depoimentos/ e liste aqui:
// { src: 'depoimentos/cliente-1.jpg', alt: 'Cliente agradecendo a recuperação do perfil' },
export const depoimentos = [];

// Sem prints, a seção mostra modelos no modo dev e fica fora do site publicado.
export const mostrarDepoimentos = depoimentos.length > 0 || import.meta.env.DEV;

export const modelosDeDepoimento = [
  'Recuperação de perfil concluída',
  'Avaliação 5 estrelas',
  'Crescimento de visualizações após o Tour 360°',
  'Recuperação de perfil concluída',
  'Avaliação 5 estrelas',
];

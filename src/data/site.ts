// Fonte única de contatos, dados da empresa e textos globais.
// Nenhum desses valores deve ser repetido em outro arquivo.

export const SITE = {
  url: 'https://argondizzo.com.br',
  nome: 'Argondizzo Consultoria e Fomento',
  nomeCurto: 'Argondizzo',
  razaoSocial: 'Argondizzo Consultoria e Fomento Ltda.',
  cnpj: '63.099.448/0001-24',
  cidade: 'Porto Alegre',
  uf: 'RS',
  ufNome: 'Rio Grande do Sul',
  pais: 'BR',
  idioma: 'pt-BR',
  locale: 'pt_BR',
  descricaoPadrao:
    'Consultoria em fomento à inovação. Avalie crédito, subvenção e cooperação tecnológica e estruture seu projeto técnico e financeiro com a Argondizzo.',
  ogImagem: '/og-image.png',
  ogImagemAlt:
    'Argondizzo Consultoria e Fomento: Fomento como estratégia de investimento em inovação',
  logoAlt: 'Argondizzo Consultoria e Fomento',
} as const;

export const CONTATO = {
  whatsappNumero: '5551999016018',
  whatsappExibicao: '(51) 99901-6018',
  telefoneInternacional: '+55 51 99901-6018',
  // TODO(Pedro): trocar por contato@argondizzo.com.br quando o Google Workspace estiver ativo.
  email: 'argondizzo.fomento@gmail.com',
  linkedinPedro: 'https://br.linkedin.com/in/pedroargondizzo',
} as const;

export const whatsappUrl = (mensagem?: string): string =>
  `https://wa.me/${CONTATO.whatsappNumero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`;

export const emailUrl = `mailto:${CONTATO.email}`;

export const PESSOA = {
  nome: 'Pedro de Almeida Neto',
  cargo: 'Consultor em fomento à inovação e responsável pela Argondizzo',
  credencial: 'Profissional de Fomento à Inovação — CFI-PRO',
  credencialEmissor: 'Instituto da Inovação',
  credencialData: '2026-05-08',
  fotoAlt:
    'Pedro de Almeida Neto, consultor em fomento à inovação e responsável pela Argondizzo',
} as const;

export const CTA = {
  principal: 'Solicitar diagnóstico',
  principalHref: '/diagnostico/',
  servicos: 'Conhecer os serviços',
  metodo: 'Ver como trabalhamos',
} as const;

export type ItemMenu = { rotulo: string; href: string; filhos?: { rotulo: string; href: string }[] };

export const MENU: ItemMenu[] = [
  {
    rotulo: 'Serviços',
    href: '/servicos/',
    filhos: [
      { rotulo: 'Visão geral', href: '/servicos/' },
      { rotulo: 'Crédito à inovação (Finep Inovacred)', href: '/servicos/credito-inovacao-finep/' },
      { rotulo: 'Automação e digitalização (Inovacred 4.0)', href: '/servicos/inovacred-4-0-automacao/' },
      { rotulo: 'Subvenção econômica', href: '/servicos/subvencao-economica/' },
      { rotulo: 'Cooperação com ICTs e Embrapii', href: '/servicos/cooperacao-tecnologica-embrapii/' },
    ],
  },
  { rotulo: 'Como trabalhamos', href: '/como-trabalhamos/' },
  { rotulo: 'Sobre', href: '/sobre/' },
  // Fase 2: { rotulo: 'Conteúdos', href: '/conteudos/' },
];

export const RODAPE_LINKS = [
  { rotulo: 'Serviços', href: '/servicos/' },
  { rotulo: 'Como trabalhamos', href: '/como-trabalhamos/' },
  { rotulo: 'Sobre', href: '/sobre/' },
  { rotulo: 'Privacidade', href: '/privacidade/' },
] as const;

/** Destino do CTA principal: na página inicial, a seção Contato; nas demais, a página de diagnóstico. */
export const ctaHref = (caminho: string): string => (caminho === '/' ? '#contato' : CTA.principalHref);

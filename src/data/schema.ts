// Dados estruturados (blueprint, seção 7). Montados a partir de site.ts.
import { SITE, CONTATO, PESSOA } from './site';

export const ORG_ID = `${SITE.url}/#organizacao`;
export const PESSOA_ID = `${SITE.url}/#pedro`;

export const organizacao = {
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORG_ID,
  name: SITE.nome,
  legalName: SITE.razaoSocial,
  taxID: SITE.cnpj,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/img/logo-argondizzo.png`,
  image: `${SITE.url}${SITE.ogImagem}`,
  description: SITE.descricaoPadrao,
  email: CONTATO.email,
  telephone: CONTATO.telefoneInternacional,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.cidade,
    addressRegion: SITE.uf,
    addressCountry: SITE.pais,
  },
  areaServed: { '@type': 'Country', name: 'Brasil' },
  knowsAbout: [
    'Fomento à inovação',
    'Finep Inovacred',
    'Inovacred 4.0',
    'Subvenção econômica',
    'Cooperação tecnológica',
    'Embrapii',
  ],
  founder: { '@id': PESSOA_ID },
  sameAs: [CONTATO.linkedinPedro],
};

export const pessoa = {
  '@type': 'Person',
  '@id': PESSOA_ID,
  name: PESSOA.nome,
  jobTitle: PESSOA.cargo,
  image: `${SITE.url}/img/pedro-almeida-neto-quadrado-600.jpg`,
  worksFor: { '@id': ORG_ID },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: PESSOA.credencial,
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: PESSOA.credencialEmissor },
    dateCreated: PESSOA.credencialData,
  },
  sameAs: [CONTATO.linkedinPedro],
};

export type Migalha = { nome: string; href: string };

export const breadcrumbList = (itens: Migalha[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: itens.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.nome,
    item: new URL(item.href, SITE.url).href,
  })),
});

export type Pergunta = { pergunta: string; resposta: string };

export const faqPage = (perguntas: Pergunta[]) => ({
  '@type': 'FAQPage',
  mainEntity: perguntas.map((p) => ({
    '@type': 'Question',
    name: p.pergunta,
    acceptedAnswer: { '@type': 'Answer', text: p.resposta },
  })),
});

export const servico = (s: { nome: string; tipo: string; descricao: string; url: string }) => ({
  '@type': 'Service',
  name: s.nome,
  serviceType: s.tipo,
  description: s.descricao,
  url: new URL(s.url, SITE.url).href,
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'Brasil' },
});

/** Junta os nós num único grafo JSON-LD. */
export const grafo = (...nos: Record<string, unknown>[]) => ({
  '@context': 'https://schema.org',
  '@graph': nos,
});

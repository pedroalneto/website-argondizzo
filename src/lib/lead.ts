// Regras do formulário de diagnóstico (blueprint, seção 5).
// Compartilhado entre o navegador (DiagnosticForm) e o servidor (/api/lead).

export const OPCOES = {
  tipo: [
    'Novo produto ou software',
    'Melhorar processo ou automatizar',
    'Pesquisar, prototipar ou testar',
    'Comprar equipamento',
    'Organizar várias iniciativas',
    'Ainda não sei',
  ],
  estagio: ['Ideia', 'Protótipo ou MVP', 'Em operação, precisa evoluir', 'Não sei'],
  investimento: [
    'Até R$ 500 mil',
    'R$ 500 mil a R$ 2 milhões',
    'R$ 2 a 10 milhões',
    'Acima de R$ 10 milhões',
    'Ainda não estimado',
  ],
  prazo: ['Em até 3 meses', '3 a 6 meses', '6 a 12 meses', 'Sem prazo definido'],
  faturamento: [
    'Até R$ 4,8 milhões',
    'R$ 4,8 a 90 milhões',
    'R$ 90 a 300 milhões',
    'Acima de R$ 300 milhões',
    'Prefiro não informar',
  ],
  origem: ['Indicação', 'LinkedIn', 'Google', 'Evento', 'Outro'],
} as const;

export const CAMPOS = [
  'tipo',
  'descricao',
  'estagio',
  'investimento',
  'prazo',
  'faturamento',
  'nome',
  'empresa',
  'cargo',
  'email',
  'whatsapp',
  'cidade',
  'origem',
  'indicacao',
] as const;

export type Campo = (typeof CAMPOS)[number];
export type Lead = Record<Campo, string>;
export type Erros = Partial<Record<Campo, string>>;

/** Campos de cada passo, na ordem em que aparecem. */
export const PASSOS: Campo[][] = [
  ['tipo', 'descricao', 'estagio'],
  ['investimento', 'prazo', 'faturamento'],
  ['nome', 'empresa', 'cargo', 'email', 'whatsapp', 'cidade', 'origem', 'indicacao'],
];

export const DESCRICAO_MIN = 30;
const MAX: Partial<Record<Campo, number>> = { descricao: 4000, indicacao: 200 };
const MAX_PADRAO = 160;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizar = (entrada: Record<string, unknown>): Lead => {
  const lead = {} as Lead;
  for (const c of CAMPOS) {
    const v = entrada[c];
    lead[c] = typeof v === 'string' ? v.trim() : '';
  }
  if (lead.origem !== 'Indicação') lead.indicacao = '';
  return lead;
};

const opcaoValida = (campo: keyof typeof OPCOES, valor: string) =>
  valor === '' || (OPCOES[campo] as readonly string[]).includes(valor);

/** Valida os campos indicados (padrão: todos). Mensagens em português claro. */
export const validar = (lead: Lead, campos: readonly Campo[] = CAMPOS): Erros => {
  const erros: Erros = {};
  const em = new Set(campos);

  if (em.has('tipo') && !lead.tipo) erros.tipo = 'Escolha o que sua empresa quer fazer.';
  if (em.has('descricao')) {
    if (!lead.descricao) erros.descricao = 'Descreva o objetivo do projeto.';
    else if (lead.descricao.length < DESCRICAO_MIN)
      erros.descricao = `Conte um pouco mais: escreva pelo menos ${DESCRICAO_MIN} caracteres (agora são ${lead.descricao.length}).`;
  }
  if (em.has('nome') && !lead.nome) erros.nome = 'Informe como podemos chamar você.';
  if (em.has('empresa') && !lead.empresa) erros.empresa = 'Informe o nome da empresa ou organização.';
  if (em.has('email')) {
    if (!lead.email) erros.email = 'Informe um e-mail para retorno.';
    else if (!EMAIL.test(lead.email)) erros.email = 'Confira o e-mail: ele parece incompleto (exemplo: nome@empresa.com.br).';
  }
  if (em.has('whatsapp') && lead.whatsapp) {
    const digitos = lead.whatsapp.replace(/\D/g, '');
    if (digitos.length < 10 || digitos.length > 13) erros.whatsapp = 'Confira o número: inclua o DDD (exemplo: 51 99999-9999).';
  }

  for (const campo of Object.keys(OPCOES) as (keyof typeof OPCOES)[]) {
    if (em.has(campo) && !erros[campo] && !opcaoValida(campo, lead[campo])) erros[campo] = 'Escolha uma das opções.';
  }
  for (const c of campos) {
    if (!erros[c] && lead[c].length > (MAX[c] ?? MAX_PADRAO)) erros[c] = 'Texto longo demais. Resuma, por favor.';
  }
  return erros;
};

// ---------- mensagem de WhatsApp (blueprint, seção 5) ----------
const TIPO_FRASE: Record<string, string> = {
  'Novo produto ou software': 'novo produto ou software',
  'Melhorar processo ou automatizar': 'melhoria de processo ou automação',
  'Pesquisar, prototipar ou testar': 'pesquisa, protótipo ou testes',
  'Comprar equipamento': 'compra de equipamento',
  'Organizar várias iniciativas': 'organização de várias iniciativas',
};
const ESTAGIO_FRASE: Record<string, string> = {
  Ideia: 'ideia',
  'Protótipo ou MVP': 'protótipo ou MVP',
  'Em operação, precisa evoluir': 'operação, buscando evoluir',
};
const PRAZO_FRASE: Record<string, string> = {
  'Em até 3 meses': 'em até 3 meses',
  '3 a 6 meses': 'em 3 a 6 meses',
  '6 a 12 meses': 'em 6 a 12 meses',
};

/** Monta a mensagem omitindo com elegância os campos vazios. */
export const mensagemWhatsapp = (d: Partial<Lead>): string => {
  const partes: string[] = [];
  if (d.nome && d.empresa) partes.push(`Olá, sou ${d.nome}, da ${d.empresa}.`);
  else if (d.nome) partes.push(`Olá, sou ${d.nome}.`);
  else partes.push('Olá!');

  const tipo = d.tipo ? TIPO_FRASE[d.tipo] : undefined;
  partes.push(tipo ? `Gostaria de conversar sobre um projeto de ${tipo}.` : 'Gostaria de conversar sobre um projeto.');

  const estagio = d.estagio ? ESTAGIO_FRASE[d.estagio] : undefined;
  const prazo = d.prazo ? PRAZO_FRASE[d.prazo] : undefined;
  if (estagio && prazo) partes.push(`Estamos na etapa de ${estagio} e precisamos decidir ${prazo}.`);
  else if (estagio) partes.push(`Estamos na etapa de ${estagio}.`);
  else if (prazo) partes.push(`Precisamos decidir ${prazo}.`);

  return partes.join(' ');
};

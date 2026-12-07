import type { APIRoute } from 'astro';
import { SITE, CONTATO, PESSOA, whatsappUrl } from '../data/site';

export const prerender = true;

const pagina = (caminho: string) => new URL(caminho, SITE.url).href;

export const GET: APIRoute = () => {
  const texto = `# ${SITE.nome}

> Consultoria em fomento à inovação com sede em ${SITE.cidade}/${SITE.uf}, que atende empresas de todo o Brasil. Avalia crédito à inovação, subvenção econômica e cooperação com instituições tecnológicas dentro da decisão financeira da empresa e estrutura com a equipe o projeto técnico e financeiro, da definição do investimento à resposta ao agente de fomento.

A Argondizzo é conduzida por ${PESSOA.nome}, administrador e ${PESSOA.credencial} (${PESSOA.credencialEmissor}). A consultoria não promete aprovação: a decisão é do agente financeiro ou da agência, conforme os critérios de cada instrumento.

## Serviços e rotas de fomento

- [Visão geral dos serviços](${pagina('/servicos/')}): diagnóstico e enquadramento, estruturação técnica e financeira, submissão e acompanhamento, planejamento da carteira de inovação.
- [Crédito à inovação (Finep Inovacred)](${pagina('/servicos/credito-inovacao-finep/')}): avaliação de projeto, garantias e capacidade de pagamento e estruturação da proposta ao agente financeiro.
- [Inovacred 4.0: automação e digitalização](${pagina('/servicos/inovacred-4-0-automacao/')}): projetos de digitalização industrial com integradora credenciada.
- [Subvenção econômica](${pagina('/servicos/subvencao-economica/')}): apoio não reembolsável em chamadas públicas.
- [Cooperação tecnológica com ICTs e Embrapii](${pagina('/servicos/cooperacao-tecnologica-embrapii/')}): desenvolvimento e testes com instituições tecnológicas e unidades Embrapii.

## Método

- [Como trabalhamos](${pagina('/como-trabalhamos/')}): sete etapas, do diagnóstico à prestação de contas, com entregas e responsabilidades de cada lado.

## Sobre

- [Sobre a Argondizzo](${pagina('/sobre/')}): trajetória de ${PESSOA.nome} em auditoria, controle interno, gestão e direção financeira.

## Contato

- [Solicitar diagnóstico](${pagina('/diagnostico/')}): formulário em três passos.
- WhatsApp: ${CONTATO.telefoneInternacional} (${whatsappUrl()})
- E-mail: ${CONTATO.email}
- Área de atuação: Brasil, com reuniões on-line e visitas quando o projeto pede.
- ${SITE.razaoSocial}, CNPJ ${SITE.cnpj}, ${SITE.cidade}/${SITE.uf}.
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

# CLAUDE.md — Site Argondizzo Consultoria e Fomento

## O projeto
Site institucional e de geração de diagnósticos da Argondizzo Consultoria e Fomento Ltda. (Porto Alegre/RS), consultoria em fomento à inovação conduzida por Pedro de Almeida Neto (CFI-PRO). Domínio: https://argondizzo.com.br

Documentos de referência (ler antes de qualquer tarefa):
- `docs/blueprint.md` — estratégia, mapa do site, conteúdo, formulário, design, SEO, stack, critérios de aceite.
- `docs/conteudo-home.md` — texto aprovado da página inicial. Usar como está.

## Idioma e tom
- Todo o conteúdo público em português do Brasil, com acentuação correta.
- Tom: direto, profissional, linguagem do empresário. Explicar siglas na primeira ocorrência.
- Nunca prometer aprovação, taxa, prazo de agente ou resultado.

## Regras de conteúdo que não podem ser quebradas
- Não publicar nome, logotipo ou resultado de cliente. O componente `CaseCard` só aparece com `published: true`, que depende de autorização escrita.
- Não publicar valores captados, taxas de aprovação, honorários ou condições de parceiros.
- Toda condição pública de programa (Finep, Embrapii etc.) leva data de consulta e link oficial.
- Exemplos são marcados como "Exemplo ilustrativo".
- Pontos marcados `[DECISÃO PEDRO]` no blueprint: usar a opção recomendada e deixar `TODO(Pedro)` no código.

## Design
- Cores: grafite #2B2B2B, dourado #C7A26A, texto #4A4A4A, branco #FFFFFF, fundo #F7F5F1. Derivado só para links/textos pequenos dourados em fundo claro: #7A5C2C.
- Dourado #C7A26A NUNCA como cor de texto em fundo claro (contraste 2,4:1). Em fundo grafite, pode (5,9:1).
- Botão em fundo claro: grafite com texto branco. Botão em fundo grafite: dourado com texto grafite.
- Fonte: Arial, "Helvetica Neue", Helvetica, sans-serif. Não carregar fontes externas.
- Logotipo: usar os PNGs de `public/img/` (original em fundo claro, negativo em fundo grafite). A tipografia do logotipo é própria da marca: nunca recriar em texto ou Arial. Proporções e área livre preservadas.
- Mobile first. Alvos de toque ≥ 44px. Respeitar `prefers-reduced-motion`.

## Técnica
- Astro + TypeScript. HTML estático por padrão. JavaScript só em ilhas (formulário, acordeão, simulador).
- Estilos a partir de `src/styles/tokens.css`. Sem cores soltas no código.
- Textos globais (contatos, CNPJ, links) só em `src/data/site.ts`.
- Conteúdo editável em `src/content/` (Markdown com schema).
- Formulário: `src/pages/api/lead.ts` valida no servidor, envia por Resend, opcionalmente cria tarefa no ClickUp, responde 200 só após o envio confirmado.
- Segredos só em variáveis de ambiente. Nunca commitar `.env`.
- JSON-LD conforme a seção 7 do blueprint. Canônico sem www.

## Contatos (fonte única: src/data/site.ts)
- WhatsApp: +55 51 99901-6018 → https://wa.me/5551999016018
- E-mail: argondizzo.fomento@gmail.com (TODO(Pedro): trocar por contato@argondizzo.com.br quando o Google Workspace estiver ativo)
- Domínio: argondizzo.com.br, já registrado no Registro.br em nome da empresa. DNS fica no Registro.br (DNSSEC ativo: não trocar servidores DNS).
- LinkedIn: https://br.linkedin.com/in/pedroargondizzo
- CNPJ: 63.099.448/0001-24

## Antes de dar uma tarefa por concluída
1. `npm run build` sem erros nem avisos.
2. Conferir os critérios da seção 11 do blueprint que se aplicam à mudança.
3. Testar em 360px e 1440px.
4. Resumir o que mudou e o que ficou pendente.

## Agent skills

### Issue tracker

Issues ficam no GitHub Issues de pedroalneto/website-argondizzo. See `docs/agents/issue-tracker.md`.

### Triage labels

Labels padrão: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: um `CONTEXT.md` e `docs/adr/` na raiz. See `docs/agents/domain.md`.

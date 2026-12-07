# Argondizzo Consultoria e Fomento — Blueprint do novo website

**Versão 1.2 · 06/12/2026 · Documento de construção para o Claude Code · atualizada com as decisões de Pedro, os arquivos de marca e a situação do domínio**

Este blueprint transforma o ensaio `Argondizzo_Conteudo_Novo_Website.md` em um site completo. O ensaio continua valendo como **fonte do texto da página inicial**. Aqui estão a estratégia, o mapa do site, o conteúdo das páginas novas, o formulário, o design system, SEO, stack técnico, publicação e critérios de aceite.

**Regra de ouro do conteúdo:** nada no site promete aprovação, taxa ou prazo de agente. Nenhum cliente é citado sem autorização escrita. Tudo que depende de Pedro aparece marcado como `[DECISÃO PEDRO]`.

---

## 0. Como usar no Claude Code

1. Criar um repositório novo (`argondizzo-site`) e colocar na raiz: este arquivo em `docs/blueprint.md`, o ensaio em `docs/conteudo-home.md` e o `CLAUDE.md` que acompanha este blueprint.
2. Colar o prompt da seção 13 e pedir ao Claude Code que **apresente o plano antes de escrever código**.
3. Construir a Fase 1 (seção 3), publicar em URL de teste da Vercel, revisar no celular e só então apontar o domínio (seção 9).

---

## 1. Diagnóstico

### Site atual (argondizzo.com.br)
- Página única exportada de construtor visual (Canva). Pedro registrou em 05/12 os textos "Fomento à Inovação e Captação de Recursos" e "Transformamos ideias em projetos financiáveis", com WhatsApp e e-mail.
- Na leitura automática feita em 06/12, só o título da página e metadados básicos apareceram. Não havia texto do corpo, meta description nem imagem de compartilhamento. **Na prática, buscadores e assistentes de IA têm muito pouco para indexar.**
- Não há formulário, serviços, método, autoria nem perguntas frequentes.

### O ensaio (pontos fortes a preservar)
- Abre pelo investimento e pela mudança que a empresa quer. Não abre pela sigla.
- Tom honesto e preciso: explica crédito, subvenção e cooperação sem prometer resultado.
- O formulário pede só o que ajuda a qualificar. O FAQ responde às objeções reais.

### O que falta para "rechear"
| Lacuna | Efeito | Solução neste blueprint |
|---|---|---|
| Página única | Pouca superfície para busca e IA. Cada rota de fomento fica escondida em um parágrafo | Páginas próprias por rota (crédito, Inovacred 4.0, subvenção, cooperação) |
| Sem prova pública | O visitante não sabe por que confiar | Bloco de credenciais (CFI-PRO, trajetória, instrumentos em que atua) e componente de caso pronto para quando houver autorização |
| Diferencial pouco explícito | Parece mais uma consultoria de captação | Seção "Por que a Argondizzo" com o olhar financeiro e o atendimento direto do consultor |
| Formulário longo em uma tela | Atrito no celular | Diagnóstico em 3 passos curtos, que já qualifica o lead |
| Nenhum canal para parceiros | A originação da Argondizzo vem de indicação | Página "Para parceiros" (contadores, integradoras, consultores) |
| Sem conteúdo próprio | Pouca autoridade e GEO fraco | Biblioteca curta de artigos, simulador crédito x caixa e radar de fomento (Fase 2) |

---

## 2. Estratégia

### Posicionamento
**A consultoria boutique que coloca o fomento dentro da decisão financeira da empresa.**

As grandes consultorias do setor competem por volume (escritórios em várias capitais, bilhões captados, softwares próprios). A Argondizzo não deve competir nesse terreno. Ela compete em três pontos que os grandes têm dificuldade de oferecer à empresa média:

1. **Quem conversa é quem estrutura.** O diagnóstico, o projeto e as diligências ficam com o consultor responsável, sem troca de equipe entre a venda e a entrega.
2. **Olhar de diretor financeiro.** A pergunta não é só "existe uma linha?", mas "vale tomar este crédito, com esta carência, estas garantias e este impacto no caixa?".
3. **Projeto que se sustenta na diligência.** Experiência em auditoria, controle interno e qualidade aplicada a evidências, responsáveis, orçamento e cronograma coerentes.

### Público prioritário
- **Primário:** empresário ou diretor de indústria média com investimento em discussão (produto, automação, processo, teste de tecnologia). Foco declarado de Pedro: empresas médias saudáveis que não acessam fomento por desconhecimento.
- **Secundário:** empresas de software e dados, agro e agroindústria, saúde.
- **Influenciadores:** diretor financeiro, responsável técnico/PD&I, contador.
- **Canal:** contadores, integradoras de automação, consultores e associações que indicam.

### Jornada e CTA
- **CTA único em todo o site:** *Solicitar diagnóstico*. O WhatsApp é a alternativa. O e-mail fica como terceiro canal.
- **Botões secundários sem competir:** "Conhecer os serviços", "Ver como trabalhamos".
- **Visitante que ainda não está pronto:** conteúdo e, na Fase 2, o simulador e o radar de fomento.

### Regras de prova (o que pode ir ao ar)
| Pode publicar | Não pode publicar sem autorização/documento |
|---|---|
| Certificação CFI-PRO (Instituto da Inovação, 08/05/2026) | Nome, logotipo ou resultado de cliente |
| Trajetória profissional pública (LinkedIn) | Valores captados, taxas de aprovação ou percentuais de êxito |
| Instrumentos em que a Argondizzo atua: Finep Inovacred via agentes financeiros, subvenção Finep, articulação com unidades Embrapii | Afirmar aprovação, contratação ou liberação de qualquer projeto |
| Exemplos ilustrativos marcados como tal | Honorários ou condições de parceiros (Otero, NeoFlux) |
| Dados públicos de fomento com data e fonte | Taxas de agentes sem data de consulta |

---

## 3. Arquitetura do site

```
/                                   Início (landing completa)
/servicos/                          Visão geral das rotas
  /servicos/credito-inovacao-finep/        Crédito à inovação (Finep Inovacred)
  /servicos/inovacred-4-0-automacao/       Automação e digitalização (Inovacred 4.0)
  /servicos/subvencao-economica/           Subvenção econômica
  /servicos/cooperacao-tecnologica-embrapii/ Cooperação com ICTs e Embrapii
  /servicos/carteira-de-inovacao/          Planejamento da carteira (Fase 2) [DECISÃO PEDRO]
/como-trabalhamos/                  Método completo (7 etapas e entregas)
/sobre/                             Pedro e a Argondizzo
/diagnostico/                       Formulário de 3 passos (página sem menu, para campanhas)
/obrigado/                          Confirmação + próximos passos + WhatsApp
/parceiros/                         Para contadores, integradoras e consultores (Fase 2)
/conteudos/                         Artigos (Fase 2)
  /conteudos/[slug]/
/ferramentas/credito-x-caixa/       Simulador (Fase 2)
/privacidade/                       Aviso de privacidade
/404
```

**Menu (desktop):** Serviços ▾ · Como trabalhamos · Sobre · Conteúdos (Fase 2) · [Solicitar diagnóstico]
**Menu (celular):** hambúrguer + barra fixa inferior com "Solicitar diagnóstico" e ícone de WhatsApp.

### Fases
| Fase | Escopo | Meta |
|---|---|---|
| **1 — MVP** | Início, Serviços (visão geral + 4 páginas), Como trabalhamos, Sobre, Diagnóstico, Obrigado, Privacidade, 404, SEO técnico completo, formulário funcionando | Publicar no domínio o quanto antes |
| **2 — Autoridade** | Parceiros, Conteúdos com 3 artigos, Simulador crédito x caixa, Carteira de inovação, Perfil da Empresa no Google, casos autorizados | 30 dias após o MVP |
| **3 — Escala** | Páginas por segmento (Indústria, Software, Agro, Saúde), Radar de fomento (newsletter), páginas de campanha | Conforme tração |

---

## 4. Página a página

> Onde estiver escrito **"texto do ensaio"**, usar o texto de `docs/conteudo-home.md` sem reescrever. O restante é conteúdo novo.

### 4.1 Início `/`

Ordem das seções:

**1. Hero** (fundo grafite)
- Sobretítulo: `Consultoria em fomento à inovação · Porto Alegre/RS`
- H1 (**decidido por Pedro em 06/12/2026**): **Fomento como estratégia de investimento em inovação**
  - Marcação: um único `<h1>` com duas linhas. Linha 1 em branco, linha 2 em dourado (permitido: fundo grafite, contraste 5,9:1). Quebra de linha depois de "estratégia" no desktop. A frase contém "inovação", bom para a busca.
  - `<h1>Fomento como estratégia <span class="h1-linha2">de investimento em inovação</span></h1>`
- Subtítulo: *Crédito à inovação, subvenção econômica e cooperação com instituições tecnológicas avaliados dentro da decisão financeira da sua empresa. A Argondizzo estrutura com a sua equipe o projeto técnico e financeiro, da definição do investimento à resposta ao agente de fomento.*
- Imagem do hero (desktop): foto de Pedro à direita, fundida ao grafite por gradiente (a foto tem fundo preto). No celular, a foto sai do hero e aparece na seção Sobre.
- Botões: **Solicitar diagnóstico** (primário, dourado sobre grafite) · *Conhecer os serviços* (link)
- Faixa de confiança logo abaixo: `Finep Inovacred` · `Subvenção econômica` · `Embrapii e ICTs` · `Profissional certificado CFI-PRO`

**2. A pergunta dos 12 meses** — texto do ensaio (seção 2), três cartões: Produtos e tecnologias · Processos e automação · Projetos que precisam de pesquisa e testes.

**3. Por que fomento** (novo, fundo claro)
- Título: *Três formas de investir em inovação com mais fôlego*
- Cartão 1 — **Preservar caixa.** O crédito à inovação permite planejar o investimento com carência e prazo longo, em vez de concentrar o desembolso agora.
- Cartão 2 — **Dividir o risco técnico.** Em chamadas de subvenção, a empresa disputa apoio não reembolsável para desenvolver o que ainda envolve incerteza tecnológica.
- Cartão 3 — **Acessar competência.** Com uma instituição tecnológica ou unidade Embrapii, a empresa desenvolve e testa com especialistas, com entregas e aportes definidos.
- Nota pequena, datada (opcional, manter atualizada): *Em 2026, a Finep aprovou complemento de R$ 1,5 bilhão ao Inovacred e a oferta potencial de crédito à inovação chegou a R$ 6,8 bilhões (Jornal do Comércio, 26/11/2026).* `[Remover ou atualizar a cada trimestre]`

**4. Serviços** — texto do ensaio (seção 3): quatro serviços + tabela "Qual modalidade pode fazer sentido". Cada linha da tabela vira cartão com link para a página da rota.

**5. Por que a Argondizzo** (novo, fundo branco, números grandes em dourado)
- 01 — **Quem conversa é quem estrutura.** O diagnóstico, o projeto e as respostas ao agente ficam com o consultor responsável. Você não repete a história para uma nova equipe depois da contratação.
- 02 — **O fomento dentro da decisão financeira.** Comparamos custo, carência, garantias, contrapartida e efeito no caixa. A captação precisa fazer sentido para quem assina o contrato.
- 03 — **Projeto que se sustenta na análise.** Objetivos, responsáveis, orçamento, cronograma e evidências coerentes entre si. É o que o agente confere na diligência.
- 04 — **Rede com quem decide e com quem desenvolve.** Interlocução com agentes financeiros e com instituições tecnológicas e unidades Embrapii, conforme o projeto.

**6. Como trabalhamos** — texto do ensaio (seção 4): quatro passos + "Exemplo ilustrativo" da parada de máquina. Link: *Ver o método completo →* `/como-trabalhamos/`.

**7. Para quem** (novo)
- Título: *Para empresas com um investimento em discussão*
- Chips de segmento: Indústria e automação · Software e dados · Agro e agroindústria · Saúde · Serviços tecnológicos
- Bloco "Faz sentido conversar quando…": há um investimento previsto nos próximos 12 meses; existe algo a desenvolver, integrar ou testar; a direção quer comparar fomento com caixa próprio ou crédito comum.
- Bloco "Talvez não seja o melhor caminho quando…": a necessidade é só capital de giro; a compra de um equipamento não muda produto nem processo; não há quem responda pela parte técnica. *Mesmo assim, podemos indicar o que observar.*

**8. Sobre (resumo)** — texto do ensaio (seção 5) com foto de Pedro e link *Conhecer a trajetória →* `/sobre/`.

**9. Perguntas frequentes** — texto do ensaio (seção 6) + três novas:
- **A Argondizzo garante a aprovação?** Não. A decisão é do agente financeiro ou da agência, conforme os critérios do instrumento. Nosso trabalho é reduzir lacunas, organizar evidências e acompanhar as etapas previstas no contrato.
- **Quanto tempo leva?** Depende da modalidade, da prontidão dos dados da empresa e do prazo de análise do agente. No diagnóstico, separamos o tempo de preparação, que depende da empresa e da consultoria, do tempo de análise, que depende do agente.
- **Atendem empresas fora do Rio Grande do Sul?** (confirmado por Pedro em 06/12/2026) *Sim. A Argondizzo está em Porto Alegre e atende empresas de todo o Brasil, com reuniões on-line e visitas quando o projeto pede.*

**10. Contato** — título e texto do ensaio (seção 7) + formulário de 3 passos embutido (seção 5 deste blueprint) + links diretos de WhatsApp e e-mail.

**11. Rodapé** — texto do ensaio (seção 8) + links: Serviços, Como trabalhamos, Sobre, Privacidade. Linha: *Argondizzo Consultoria e Fomento Ltda. · CNPJ 63.099.448/0001-24 · Porto Alegre, RS*.

---

### 4.2 Modelo das páginas de serviço

Todas seguem a mesma estrutura (componente `ServiceLayout`):

1. Breadcrumb · H1 · subtítulo · botão *Conversar sobre meu projeto*
2. **Quando vale avaliar** (3 a 4 situações reconhecíveis)
3. **O que analisamos antes de investir na elaboração** (lista)
4. **Como a Argondizzo ajuda** (entregas)
5. **Referência pública** (dados datados, com link oficial, quando houver)
6. **Perguntas frequentes da rota** (3)
7. CTA final + links para as outras rotas

#### `/servicos/credito-inovacao-finep/`
- **Title:** Crédito à inovação Finep Inovacred | Argondizzo
- **H1:** Crédito à inovação para desenvolver e melhorar produtos e processos
- **Subtítulo:** O Finep Inovacred é operado por agentes financeiros credenciados. Ajudamos a avaliar se o projeto, as garantias e a capacidade de pagamento sustentam a operação e estruturamos a proposta com a sua equipe.
- **Quando vale avaliar:** a empresa tem um investimento planejado em desenvolvimento ou melhoria tecnológica · quer preservar caixa para operar e crescer em paralelo · precisa de prazo compatível com o tempo de maturação do projeto · já tem relacionamento bancário e quer comparar alternativas.
- **O que analisamos:** proponente e porte · objeto técnico e o que ainda precisa ser desenvolvido · agente financeiro adequado · despesas do projeto · garantias exigidas · capacidade de pagamento e cronograma de liberações · documentação societária e contábil.
- **Entregas:** histórico da empresa · projeto de inovação · projeção financeira · submissão ao agente e respostas às diligências · orientação à prestação de contas.
- **Referência pública (consultada em 06/12/2026, conferir antes de publicar):** segundo a página de crédito descentralizado da Finep, o Inovacred atende operações de até R$ 30 milhões, com carência de até 24 meses e prazo total de até 96 meses, e taxas atreladas à TR que variam conforme o porte. As condições efetivas dependem do agente e da operação. Link: https://www.finep.gov.br/credito-operado-por-agentes
- **FAQ:** *O crédito pode incluir equipe própria?* Itens financiáveis seguem as regras do programa e do agente. Verificamos no diagnóstico o que se aplica ao seu orçamento. · *Já fui aprovado tecnicamente, mas faltou garantia. E agora?* Vale reavaliar garantias, agente e desenho do projeto. O projeto técnico pode ser aproveitado, com ajustes ao novo agente. · *Crédito à inovação compensa mais que usar caixa próprio?* Depende do custo do capital da empresa, do cronograma e da capacidade de pagamento. Comparamos os dois caminhos com as datas reais de desembolso.

#### `/servicos/inovacred-4-0-automacao/` (página estratégica para a indústria média)
- **Title:** Inovacred 4.0: financiamento para automação e digitalização | Argondizzo
- **H1:** Automação, integração e rastreabilidade na fábrica com crédito à inovação
- **Subtítulo:** Quando o problema é perda, retrabalho, parada ou falta de dados de produção, a solução pode virar um projeto de digitalização. Ajudamos a medir o problema, comparar com a compra isolada e estruturar o projeto.
- **Quando vale avaliar:** erros de pesagem, dosagem ou apontamento · paradas não planejadas · dependência de uma pessoa para operar · falta de rastreabilidade por lote · um equipamento que só resolve o gargalo se estiver integrado ao processo.
- **O que analisamos:** o processo atual e onde ocorre a perda · o indicador que vai provar o ganho · a solução e a integradora · a diferença entre comprar uma máquina e implantar uma solução digital · o esforço da operação durante a implantação.
- **Referência pública (consultada em 06/12/2026):** o Inovacred 4.0 exige a implantação de solução de digitalização por integradora credenciada e segue as faixas de público do Inovacred, segundo a página da Finep.
- **Exemplo ilustrativo:** usar o caso da parada de máquina do ensaio ou criar um de pesagem: *Uma fábrica de alimentos trabalha com dezenas de misturas e depende do proprietário para corrigir erros de pesagem. Antes de comprar uma máquina, a equipe acompanha um lote do início ao fim e mede variação, perda e tempo. Com os números, decide se a solução é a máquina isolada ou balanças integradas com registro por lote.* (Genérico, sem identificar cliente.)
- **FAQ:** *Preciso já ter escolhido a integradora?* Não para conversar. Para o projeto, a solução e o fornecedor credenciado precisam estar definidos. · *Comprar uma máquina nova é inovação?* Depende do que muda no processo. Uma compra só para ampliar capacidade pode ter outras linhas. · *Vale para empresa média?* Verificamos porte e enquadramento conforme as faixas vigentes do programa.

#### `/servicos/subvencao-economica/`
- **Title:** Subvenção econômica para inovação | Argondizzo
- **H1:** Subvenção econômica: apoio não reembolsável para projetos com risco tecnológico
- **Subtítulo:** A subvenção é disputada em chamadas públicas, com temas, regras e prazos próprios. Avaliamos a aderência do projeto à chamada e estruturamos uma proposta que a empresa consiga executar e comprovar.
- **Quando vale avaliar:** existe incerteza tecnológica real a ser resolvida · o tema conversa com uma chamada aberta ou prevista · a empresa consegue arcar com a contrapartida e a documentação de habilitação · há equipe técnica para sustentar o plano.
- **O que analisamos:** tema e linha da chamada · porte e regime · contrapartida · documentação de habilitação · ponto de partida e ponto de chegada do desenvolvimento (nível de maturidade tecnológica, TRL) · participação de ICT quando exigida · despesas elegíveis.
- **Contexto (datar):** a segunda rodada do programa Mais Inovação Brasil, ligada à Nova Indústria Brasil, foi lançada em 2026 com chamadas temáticas de subvenção. `[Manter apenas chamadas vigentes, com link para finep.gov.br/chamadas-publicas]`
- **FAQ:** *Subvenção é dinheiro que não precisa ser devolvido?* É apoio não reembolsável, com obrigações de execução e prestação de contas previstas na chamada. · *Posso apresentar qualquer projeto?* Ele precisa estar aderente ao tema e às regras da chamada. · *E se não houver chamada aberta?* Preparamos o projeto e acompanhamos as janelas ou avaliamos crédito e cooperação.

#### `/servicos/cooperacao-tecnologica-embrapii/`
- **Title:** Cooperação tecnológica com ICTs e Embrapii | Argondizzo
- **H1:** Desenvolva com especialistas: cooperação com instituições tecnológicas e unidades Embrapii
- **Subtítulo:** Quando falta competência técnica ou estrutura de laboratório, um projeto cooperado pode dividir o trabalho e os aportes. Ajudamos a traduzir o desafio, encontrar a unidade adequada e negociar escopo, entregas e propriedade intelectual.
- **Quando vale avaliar:** o desafio exige conhecimento que a empresa não tem · é preciso testar, ensaiar ou validar antes de investir em escala · a empresa quer dividir custo e risco do desenvolvimento.
- **O que analisamos:** o desafio técnico e o critério de sucesso · a competência da unidade · o plano de trabalho com fases e entregas · os aportes de cada parte · propriedade intelectual · o que a empresa precisa decidir ao final de cada fase.
- **FAQ:** *A empresa precisa ter pesquisadores?* Precisa de alguém que responda pelo desafio e acompanhe as entregas. · *Quem fica com a propriedade intelectual?* É negociada no projeto, conforme o acordo entre as partes. · *Posso combinar cooperação com crédito?* Em alguns casos, sim. Avaliamos o desenho no diagnóstico.

#### `/servicos/carteira-de-inovacao/` (Fase 2)
`[DECISÃO PEDRO]` A oferta recorrente ainda não tem frequência, escopo nem preço definidos. Até lá, publicar como conversa:
- **H1:** Planejamento da carteira de inovação
- **Texto:** *Para empresas com mais de uma iniciativa: inventariamos os projetos, priorizamos o investimento, organizamos as evidências que cada um precisa e acompanhamos as janelas de fomento.* CTA: *Conversar sobre minha carteira*.

#### `/servicos/` (visão geral)
Título: *Serviços e rotas de fomento*. Repetir os quatro serviços do ensaio e a grade das rotas com link para cada página.

---

### 4.3 `/como-trabalhamos/`
- **H1:** Como trabalhamos: da primeira conversa à prestação de contas
- Intro: *Você acompanha cada etapa e sabe o que precisa decidir. Responsabilidades e entregas são acordadas antes da contratação.*
- **Linha do tempo das 7 etapas** (componente `ProcessTimeline`), cada uma com "O que fazemos", "O que a empresa fornece" e "Como sabemos que avançou":
  1. **Diagnóstico** — Reunião com as áreas de negócio e técnica: o que motivou a conversa, solução pretendida, estágio, investimento e responsável. *Avanço:* ficha validada.
  2. **Avaliação preliminar** — Comparação de instrumentos, lacunas de dados e consulta às regras ou ao agente. *Avanço:* decisão de avançar, aguardar ou buscar outra rota.
  3. **Escopo e contratação** — Entregas, responsabilidades, honorários, prazos e extensão do acompanhamento. *Avanço:* aceite escrito e interlocutores nomeados.
  4. **Estruturação** — Histórico da empresa, projeto de inovação, metas, indicadores, equipe, orçamento, cronograma e projeção financeira. A empresa fornece e valida os dados. *Avanço:* versão validada pelas áreas técnica e financeira.
  5. **Submissão** — Conferência de formulários, anexos e assinaturas. *Avanço:* protocolo e cópia do dossiê com a empresa.
  6. **Análise e diligências** — Controle de perguntas, prazos, responsáveis e respostas. *Avanço:* diligências respondidas e posição formal do agente.
  7. **Contratação e execução** — Conferência da liberação, organização de evidências técnicas e financeiras e apoio à prestação de contas, conforme o escopo. *Avanço:* marcos e comprovantes conciliados.
- Bloco **"O que você recebe em um projeto de crédito à inovação"**: as 5 entregas (seção 4.2).
- Bloco **"O que pedimos da sua empresa"**: um responsável técnico, um responsável financeiro, dados validados e decisões nos prazos combinados.
- CTA.

### 4.4 `/sobre/`
- **H1:** Sobre a Argondizzo
- Texto do ensaio (seção 5), ampliado com:
  - **Trajetória** (linha do tempo curta): PwC (consultoria SAP) · Gerdau (auditoria interna) · Kepler Weber (auditoria interna) · Constat (auditoria da qualidade, certificação ISO 9001) · CORSAN (15 anos em controle interno, sistemas comerciais e gestão) · Corb Science Solutions (sócio administrador, estruturação financeira e governança de empresa de base científica) · Argondizzo (desde 2025).
  - **Como essa trajetória aparece no seu projeto:** perguntas de auditoria sobre documentos, responsáveis e comprovação; leitura financeira de carência, garantias e capacidade de pagamento; experiência de quem dirigiu as finanças de uma empresa de base científica.
  - **Credencial:** Profissional de Fomento à Inovação — CFI-PRO, Instituto da Inovação, emitida em 08/05/2026.
  - Foto profissional de Pedro (recebida em 06/12/2026: `public/img/pedro-almeida-neto-*.webp/.jpg`), em bloco de fundo grafite com a foto fundida por gradiente. Texto alternativo: "Pedro de Almeida Neto, consultor em fomento à inovação e responsável pela Argondizzo". Link LinkedIn, dados da empresa (razão social, CNPJ, Porto Alegre).
  - Frase de assinatura (opcional): *Nexialista por formação e por escolha: conectar negócio, tecnologia e finanças é o centro do trabalho.* `[DECISÃO PEDRO]`

### 4.5 `/diagnostico/` e `/obrigado/`
- `/diagnostico/`: página **sem menu de navegação** (só logo e WhatsApp), para anúncios e links de parceiros. Título: *Diagnóstico inicial do seu projeto*. Subtítulo: *Três passos, cerca de 2 minutos. Respondemos pelo canal que você indicar.* Formulário da seção 5. Ao lado (desktop): "O que acontece depois" — 1. Lemos a descrição. 2. Retornamos para combinar a conversa. 3. Na conversa, indicamos o caminho provável e o que precisa ser aprofundado.
- `/obrigado/`: *Recebemos sua mensagem. A Argondizzo entrará em contato pelo canal que você informou.* (texto do ensaio) + botão *Adiantar pelo WhatsApp* com mensagem preenchida a partir do formulário + checklist "Para a conversa, ajuda ter à mão": descrição do que já existe, faixa de investimento, quem decide, prazo. `noindex`.

### 4.6 `/parceiros/` (Fase 2)
- **H1:** Para contadores, integradoras e consultores
- Texto: *Você atende empresas que planejam investir em produto, processo ou tecnologia? Muitas desconhecem as alternativas de fomento. A Argondizzo conduz o diagnóstico e a estruturação, e você continua sendo a referência do seu cliente.*
- Como funciona: 1. Você apresenta a empresa. 2. Fazemos o diagnóstico com você, se preferir. 3. Combinamos papéis e condições por escrito antes de qualquer proposta.
- **Não publicar percentuais.** Texto: *As condições de parceria são definidas em acordo, conforme a contribuição de cada parte.*
- Formulário curto com `tipo=parceiro` (nome, empresa, tipo de parceiro, e-mail, WhatsApp, mensagem).

### 4.7 `/conteudos/` (Fase 2) — pautas iniciais
| Título | Intenção de busca | Fonte interna |
|---|---|---|
| Crédito à inovação ou caixa próprio: como comparar sem se enganar | "financiar inovação ou usar caixa" | Folheto R$ 300 mil (manter as ressalvas: não chamar a diferença de ganho, mostrar a cronologia) |
| Quando a automação vira projeto de inovação | "Inovacred 4.0", "financiamento automação industrial" | Roteiro institucional, exemplo de parada de máquina |
| Crédito, subvenção e cooperação: qual rota para o seu projeto | "tipos de fomento à inovação" | FAQ e tabela de modalidades |
| O que é TRL e por que o agente pergunta | "TRL nível de maturidade tecnológica" | Prática nos projetos |
| Fomento como estratégia de capital: o que empresas experientes fazem diferente | "fomento à inovação estratégia" | Texto WEG/Finep do LinkedIn |
| Embrapii para empresas médias: como funciona um projeto cooperado | "Embrapii como funciona empresa" | Experiência com unidades |

Cada artigo: 900 a 1.400 palavras, resumo de 3 linhas no topo (bom para IA), data, autor (Pedro, com link para `/sobre/`), FAQ ao final, CTA para diagnóstico.

### 4.8 `/ferramentas/credito-x-caixa/` (Fase 2)
Simulador interativo, diferencial forte para o público financeiro.
- **Entradas editáveis:** valor do investimento; taxa do financiamento a.a.; carência (meses); prazo de amortização (meses, SAC); taxa de análise %; honorários %; rendimento bruto a.a. do capital preservado.
- **Saídas:** cronograma mensal de parcelas (juros na carência + SAC); total de juros e taxas; saldo projetado do capital aplicado; gráfico de caixa acumulado nos dois caminhos.
- **Ressalvas obrigatórias na tela:** *Simulação ilustrativa. Não considera tributos, inflação nem equivalência temporal dos fluxos. As condições reais dependem do agente e da operação. A devolução do principal também sai do caixa.* Não exibir "ganho" nem "economia" como resultado.
- CTA: *Simular com os números reais da minha empresa* → diagnóstico.

### 4.9 `/privacidade/`
Estrutura (o texto final deve ser validado por advogado):
1. Quem somos (controlador): Argondizzo Consultoria e Fomento Ltda., CNPJ 63.099.448/0001-24, Porto Alegre/RS. Contato para assuntos de dados: e-mail.
2. Dados coletados no formulário e na troca de mensagens.
3. Finalidade: responder ao contato e avaliar o projeto informado.
4. Base legal sugerida: procedimentos preliminares relacionados a contrato a pedido do titular (LGPD, art. 7º, V). `[Validar]`
5. Com quem compartilhamos: provedores de hospedagem, envio de e-mail e gestão de tarefas usados para operar o atendimento.
6. Retenção, segurança e direitos do titular.
7. Cookies: o site não usa cookies de publicidade. Medição de audiência sem cookies (seção 10).
8. Data da última atualização.

---

## 5. Formulário de diagnóstico (3 passos)

Componente `DiagnosticForm`, usado na Início (seção Contato) e em `/diagnostico/`. Barra de progresso "Passo 1 de 3". Botões *Continuar* / *Voltar*. Validação por passo, mensagens de erro em português claro, foco no primeiro campo inválido.

**Passo 1 — Seu projeto**
| Campo | Tipo | Obrigatório | Opções / ajuda |
|---|---|---|---|
| O que sua empresa quer fazer? | cartões de escolha única | Sim | Novo produto ou software · Melhorar processo ou automatizar · Pesquisar, prototipar ou testar · Comprar equipamento · Organizar várias iniciativas · Ainda não sei |
| Descreva o objetivo e o que precisa mudar | textarea (mín. 30 caracteres) | Sim | *Conte o objetivo, o estágio atual e o que precisa mudar.* |
| Em que estágio está? | seleção | Não | Ideia · Protótipo ou MVP · Em operação, precisa evoluir · Não sei |

**Passo 2 — Investimento e prazo**
| Campo | Tipo | Obrigatório | Opções |
|---|---|---|---|
| Investimento estimado | seleção | Não | Até R$ 500 mil · R$ 500 mil a R$ 2 milhões · R$ 2 a 10 milhões · Acima de R$ 10 milhões · Ainda não estimado |
| Quando a empresa precisa decidir? | seleção | Não | Em até 3 meses · 3 a 6 meses · 6 a 12 meses · Sem prazo definido |
| Faturamento anual da empresa | seleção | Não | Até R$ 4,8 milhões · R$ 4,8 a 90 milhões · R$ 90 a 300 milhões · Acima de R$ 300 milhões · Prefiro não informar |

**Passo 3 — Contato**
| Campo | Obrigatório | Ajuda |
|---|---|---|
| Nome | Sim | Como podemos chamar você? |
| Empresa | Sim | Nome da empresa ou organização |
| Cargo | Não | Ex.: diretor, sócio, gerente industrial |
| E-mail | Sim | E-mail para retorno |
| WhatsApp ou telefone | Não | Inclua o DDD |
| Cidade/UF | Não | — |
| Como conheceu a Argondizzo? | Não | Indicação · LinkedIn · Google · Evento · Outro. Se "Indicação": campo "Quem indicou?" |

> O campo "Quem indicou?" é estratégico: registra a origem para os acordos com parceiros.

**Aviso junto ao botão** (texto do ensaio): *Usaremos seus dados para responder ao contato sobre o projeto. Envie uma descrição inicial e deixe os documentos confidenciais para uma conversa posterior.* + link para `/privacidade/`. Sem caixa de consentimento obrigatória.

**Botão final:** *Enviar meu projeto*

**Antispam:** campo honeypot oculto + Cloudflare Turnstile (invisível).

**Envio (`POST /api/lead`, função serverless):**
1. Valida os dados no servidor (mesmas regras do cliente).
2. Envia e-mail para a caixa de atendimento (Resend), com assunto `Diagnóstico | {empresa} | {tipo} | {faixa}` e todos os campos.
3. *(Opcional, recomendado)* Cria tarefa no ClickUp na lista de prospecção da área "Estratégia e Vendas", com nome `Diagnóstico site - {empresa}`, descrição com os campos e tag `site`. Token e ID da lista em variáveis de ambiente. `[DECISÃO PEDRO: ID da lista]`
4. Responde `200` só quando o e-mail foi aceito. Então redireciona para `/obrigado/`.
5. Se falhar: mostrar a mensagem do ensaio (*Sua mensagem ainda não foi enviada. Tente novamente ou fale com a Argondizzo pelo WhatsApp.*) com o botão de WhatsApp, **sem apagar o que a pessoa digitou**.

**Mensagem de WhatsApp gerada** (`/obrigado/` e botão de erro), a partir do texto do ensaio:
`Olá, sou {nome}, da {empresa}. Gostaria de conversar sobre um projeto de {tipo}. Estamos na etapa de {estágio} e precisamos decidir {prazo}.` Campos vazios são omitidos com elegância. Link `https://wa.me/5551999016018?text=` com `encodeURIComponent`.

---

## 6. Design system

### Tokens de cor (padrão aprovado em 06/11/2026)
```css
--grafite: #2B2B2B;      /* fundos escuros, títulos, botão primário em fundo claro */
--dourado: #C7A26A;      /* detalhes, filetes, números, ícones, botão em fundo escuro */
--texto: #4A4A4A;        /* corpo do texto */
--branco: #FFFFFF;
--fundo: #F7F5F1;        /* seções alternadas */
--dourado-texto: #7A5C2C;/* DERIVADO só para links e textos pequenos dourados em fundo claro */
```

### Contrastes medidos (WCAG)
| Combinação | Razão | Uso permitido |
|---|---|---|
| Dourado #C7A26A sobre branco | 2,39 | Somente decoração (filetes, ícones grandes). **Nunca texto** |
| Dourado sobre #F7F5F1 | 2,19 | Somente decoração |
| Dourado sobre grafite | 5,94 | Texto e botões ✔ |
| Grafite sobre dourado | 5,94 | Texto do botão dourado ✔ |
| Texto #4A4A4A sobre #F7F5F1 | 8,14 | Corpo ✔ |
| Branco sobre grafite | 14,16 | ✔ |
| Dourado-texto #7A5C2C sobre #F7F5F1 | 5,68 | Links ✔ |

**Botões:** em fundo claro → grafite com texto branco; em fundo grafite → dourado com texto grafite. Foco visível: contorno de 2px dourado com 2px de afastamento.

### Tipografia
- Família aprovada: **Arial** → `font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;` (sem download de fonte, carregamento instantâneo).
- Escala (fluida com `clamp`): H1 40–56px/1.1 negrito · H2 30–40px/1.2 · H3 20–24px/1.3 · corpo 17–18px/1.65 · pequeno 14px.
- A sofisticação vem do espaço e da hierarquia: sobretítulos em caixa alta com espaçamento de 0,12em em dourado (sobre grafite) ou dourado-texto (sobre claro), filete dourado de 48×2px acima dos H2, números grandes em dourado nos diferenciais.
- Largura de leitura máxima: 68 caracteres.

### Layout e componentes
- Contêiner de 1200px, grade de 12 colunas, espaçamento de seção 96px (desktop) / 64px (celular).
- Alternância: grafite (hero, CTA final) · branco · #F7F5F1.
- Componentes: `Header`, `MobileCTABar`, `Hero`, `TrustStrip`, `CardGrid`, `RouteCard`, `NumberedFeature`, `ProcessSteps` (4), `ProcessTimeline` (7), `IllustrativeExample` (com selo "Exemplo ilustrativo"), `SegmentChips`, `FitBlock` (faz sentido / talvez não), `AuthorCard`, `FAQ` (acordeão com `<details>`), `DiagnosticForm`, `CaseCard` (pronto, oculto até haver caso autorizado: `published: false`), `Footer`, `Breadcrumb`.
- Ícones de linha (Lucide), traço 1,5px, em dourado.
- **Imagens:** evitar banco de imagens genérico (aperto de mão, lâmpada). Preferir desenhos de linha finos no estilo "planta técnica" (grade, cotas, fluxos) em dourado sobre grafite, que remetem a projeto estruturado. Foto real de Pedro na seção Sobre.
- **Logotipo:** usar os arquivos entregues em 06/12/2026 (lista abaixo), preservando proporções e área livre. A tipografia do logotipo é própria da marca e fica sempre como imagem. Não recriar em Arial. Se houver um SVG original, substituir os PNGs depois.

### Arquivos de marca e imagem (pasta `public/`, entregues em 06/12/2026)
| Arquivo | Uso |
|---|---|
| `img/logo-argondizzo.png` | Logotipo original recortado, fundo transparente. Usar em fundos claros |
| `img/logo-argondizzo-header@2x.png` / `.webp` | Cabeçalho claro (exibir com 80px de altura) |
| `img/logo-argondizzo-negativo.png` e `-header@2x` | Versão negativa (letras brancas, dourado preservado) para fundo grafite: hero, rodapé. **Gerada a partir do original: Pedro deve confirmar** |
| `img/simbolo-a-512.png` / `img/simbolo-a-negativo-512.png` | Símbolo "A" isolado, para selos, carregamento e redes |
| `favicon.ico`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Ícones do navegador e do celular |
| `og-image.png` (1200×630) | Imagem de compartilhamento (WhatsApp, LinkedIn): título do hero, logotipo negativo e foto |
| `img/pedro-almeida-neto-1200/800.webp/.jpg` | Retrato vertical (Sobre, hero desktop) |
| `img/pedro-almeida-neto-quadrado-600.webp/.jpg` | Cartão de autor, artigos |

- **Cabeçalho:** fundo branco com o logotipo original (fica mais fiel à marca) e o hero em grafite logo abaixo. O logotipo negativo vai no rodapé e na imagem de compartilhamento.
- **Movimento:** apenas revelação suave (opacidade + 8px) ao rolar, desligada com `prefers-reduced-motion`.
- **Celular:** botões empilhados com largura total, alvos de toque ≥ 44px, barra fixa inferior com *Solicitar diagnóstico* + ícone de WhatsApp (some quando o formulário está visível).

---

## 7. SEO e GEO (busca tradicional e assistentes de IA)

### Base técnica
- HTML estático renderizado no servidor: todo o texto precisa aparecer no código-fonte (`curl` deve mostrar o conteúdo).
- Domínio canônico: `https://argondizzo.com.br` (sem www). Redirecionar `www` → raiz com 301.
- `sitemap.xml`, `robots.txt`, `<link rel="canonical">`, `lang="pt-BR"`, Open Graph e Twitter Card em todas as páginas, imagem OG 1200×630 nas cores da marca.
- `llms.txt` na raiz com resumo da Argondizzo, serviços, método, área de atuação, contato e links das páginas.
- Uma única H1 por página, hierarquia de títulos limpa, textos alternativos descritivos.

### Metadados
| Página | Title | Description |
|---|---|---|
| Início | Fomento como estratégia de investimento em inovação \| Argondizzo | Consultoria em fomento à inovação. Avalie crédito, subvenção e cooperação tecnológica e estruture seu projeto técnico e financeiro com a Argondizzo. |
| Crédito | Crédito à inovação Finep Inovacred \| Argondizzo | Avaliamos projeto, garantias e capacidade de pagamento e estruturamos com sua equipe a proposta de crédito à inovação ao agente financeiro. |
| Inovacred 4.0 | Inovacred 4.0: automação e digitalização \| Argondizzo | Perda, parada ou falta de dados na produção? Avalie se a automação pode virar um projeto de digitalização financiado com crédito à inovação. |
| Subvenção | Subvenção econômica para inovação \| Argondizzo | Apoio não reembolsável em chamadas públicas. Avaliamos aderência, contrapartida e documentação e estruturamos a proposta. |
| Cooperação | Cooperação tecnológica com ICTs e Embrapii \| Argondizzo | Desenvolva e teste com instituições tecnológicas e unidades Embrapii, com escopo, entregas, aportes e propriedade intelectual definidos. |
| Como trabalhamos | Como trabalhamos \| Argondizzo | Do diagnóstico à prestação de contas: etapas, entregas e responsabilidades de cada lado em um projeto de fomento à inovação. |
| Sobre | Sobre a Argondizzo \| Pedro de Almeida Neto, CFI-PRO | Consultoria em fomento à inovação conduzida por Pedro de Almeida Neto, administrador com experiência em auditoria, controle e finanças. |
| Diagnóstico | Solicitar diagnóstico \| Argondizzo | Descreva seu projeto em três passos. A Argondizzo retorna para conversar sobre o caminho de fomento mais provável. |

### Palavras-chave por página
- Início: consultoria fomento à inovação, consultoria Finep Porto Alegre, captação de recursos para inovação RS
- Crédito: Finep Inovacred, crédito para inovação, financiamento inovação empresa
- 4.0: Inovacred 4.0, financiamento automação industrial, digitalização indústria crédito
- Subvenção: subvenção econômica Finep, recurso não reembolsável inovação, chamada pública Finep consultoria
- Cooperação: Embrapii como funciona, projeto cooperado ICT, cooperação tecnológica empresa

### Dados estruturados (JSON-LD)
- **Todas as páginas:** `ProfessionalService` + `Organization` com `name`, `legalName` ("Argondizzo Consultoria e Fomento Ltda."), `taxID` (CNPJ), `url`, `logo`, `email`, `telephone` (+55 51 99901-6018), `address` (Porto Alegre, RS, BR), `areaServed` (Brasil), `founder` → `Person` (Pedro de Almeida Neto, `jobTitle`, `hasCredential` CFI-PRO, `sameAs` LinkedIn).
- **Serviços:** `Service` com `serviceType`, `provider`, `areaServed`.
- **FAQ:** `FAQPage` nas páginas com perguntas.
- **Internas:** `BreadcrumbList`.
- **Artigos (Fase 2):** `Article` com autor e datas.

### Fora do site
- Google Search Console e Bing Webmaster Tools com o sitemap enviado.
- Perfil da Empresa no Google (Porto Alegre), com o mesmo nome, telefone e site.
- LinkedIn da empresa e de Pedro apontando para o novo site, com o mesmo texto de descrição.

---

## 8. Stack técnico

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **Astro** (versão estável atual) + TypeScript | Gera HTML estático com quase nenhum JavaScript. É o padrão de mercado para sites institucionais rápidos e bons em SEO |
| Estilo | CSS com variáveis (tokens da seção 6), ou Tailwind configurado com os mesmos tokens | Controle total do padrão visual |
| Conteúdo | Coleções de conteúdo em Markdown (`src/content/servicos`, `src/content/conteudos`, `src/content/casos`) | Pedro (ou o Claude Code) edita texto sem mexer em componentes |
| Interatividade | Ilhas do Astro só no formulário, acordeão e simulador | Mantém a página leve |
| Formulário | Função serverless em `/api/lead` + **Resend** para e-mail + **Cloudflare Turnstile** | Controle do envio, sem terceiros visíveis |
| Integração | API do ClickUp (opcional) | Lead vira tarefa na rotina que Pedro já usa |
| Hospedagem | **Vercel** (adaptador oficial do Astro) | Publicação a cada commit, URL de teste por versão, SSL automático |
| Repositório | GitHub privado | Histórico e reversão |
| Medição | Vercel Web Analytics (sem cookies) | Dispensa banner de cookies |

### Estrutura de pastas
```
argondizzo-site/
├─ CLAUDE.md
├─ docs/ (blueprint.md, conteudo-home.md)
├─ public/ (logo.svg, og-image.png, favicon, llms.txt, robots.txt)
├─ src/
│  ├─ components/ (Header, Hero, DiagnosticForm, FAQ, ...)
│  ├─ layouts/ (BaseLayout.astro, ServiceLayout.astro, ArticleLayout.astro)
│  ├─ content/ (servicos/, conteudos/, casos/, faq/)
│  ├─ data/ (site.ts: contatos, CNPJ, links, textos globais)
│  ├─ pages/ (index, servicos/, como-trabalhamos, sobre, diagnostico, obrigado, privacidade, 404, api/lead.ts)
│  └─ styles/ (tokens.css, global.css)
└─ astro.config.mjs
```

### Variáveis de ambiente
`RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `CLICKUP_TOKEN` (opcional), `CLICKUP_LIST_ID` (opcional).

---

## 9. Publicação e migração do domínio

### Situação do domínio (consulta WHOIS no Registro.br em 06/12/2026)
| Item | Valor |
|---|---|
| Domínio | argondizzo.com.br — **já registrado, não precisa comprar** |
| Titular | Argondizzo Consultoria e Fomento Ltda. (CNPJ 63.099.448/0001-24) |
| Responsável | Pedro de Almeida Neto |
| Contato (ID) | PEANE73 · e-mail de contato argondizzo.fomento@gmail.com |
| Criado / expira | 11/11/2025 / **11/11/2027** |
| Servidores DNS | d.sec.dns.br e e.sec.dns.br (DNS do próprio Registro.br) |
| DNSSEC | Ativo (registro DS publicado) |
| Hoje aponta para | Site exportado do Canva (domínio conectado em 19/11/2025) |

**Consequências práticas:**
- Todos os registros (site, e-mail, verificações) são criados no painel do Registro.br, em "DNS" do domínio. Acesso com o ID PEANE73 ou o CPF de Pedro.
- **Manter o DNS no Registro.br.** Trocar os servidores DNS com o DNSSEC ativo derruba o domínio se o registro DS não for removido antes. Não há motivo para trocar.
- Ativar a renovação automática ou anotar o vencimento em 11/11/2027 no ClickUp.

### E-mail no domínio
- Recomendação: **Google Workspace Business Starter** (mesma interface do Gmail que Pedro já usa). Criar `pedro@argondizzo.com.br` como caixa principal e `contato@argondizzo.com.br` como alias (sem custo extra).
- Passos: contratar o Workspace com o domínio → criar no painel DNS do Registro.br o TXT de verificação do Google, os registros MX do Google, o SPF (`v=spf1 include:_spf.google.com ~all`), o DKIM gerado no Admin do Google e um DMARC inicial (`v=DMARC1; p=none; rua=mailto:pedro@argondizzo.com.br`).
- Para o formulário, verificar o domínio também no Resend (registros que ele indicar, num subdomínio como `send.argondizzo.com.br`) e enviar de `site@argondizzo.com.br` para `contato@argondizzo.com.br`.
- Depois: trocar o e-mail em `src/data/site.ts`, assinatura, LinkedIn, propostas e o contato do domínio no Registro.br.

### Publicação
1. Publicar primeiro na URL de teste da Vercel. Revisar no celular e no desktop.
2. No painel DNS do Registro.br, **anotar (print) todos os registros atuais** antes de mudar qualquer coisa: os do Canva (A e TXT) e os do e-mail, se já existirem.
3. Reduzir o TTL para 300 segundos um dia antes da troca.
4. Adicionar `argondizzo.com.br` e `www.argondizzo.com.br` no projeto da Vercel e criar os registros indicados por ela. Manter os registros de e-mail intactos.
5. Validar SSL, a raiz e o www, o redirecionamento 301 e o formulário em produção.
6. Só depois desconectar o domínio do Canva.
7. Enviar o sitemap ao Search Console. Atualizar links no LinkedIn, assinatura de e-mail e materiais.

Enquanto o e-mail no domínio não existir, o site usa argondizzo.fomento@gmail.com e o formulário pode enviar pelo domínio de testes do Resend para esse Gmail.

---

## 10. Medição

Eventos (Vercel Web Analytics, sem cookies):
`cta_diagnostico_click` (com a seção de origem) · `form_step_1` / `form_step_2` / `form_step_3` · `form_submit_success` · `form_submit_error` · `whatsapp_click` · `email_click` · `simulador_uso` (Fase 2).

Indicador principal: **diagnósticos qualificados por mês** (com faixa de investimento e prazo preenchidos). Cruzar mensalmente com o funil da Argondizzo no ClickUp (conversa com decisor → diagnóstico → proposta → contrato).

---

## 11. Critérios de aceite (Fase 1)

- [ ] Todo o texto aparece no HTML entregue pelo servidor (testar com `curl`).
- [ ] Lighthouse no celular: Desempenho ≥ 95, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO = 100.
- [ ] Nenhum texto em dourado sobre fundo claro. Contraste AA em todos os textos.
- [ ] Sem rolagem horizontal em 360px. Botões e campos empilhados no celular. Alvos de toque ≥ 44px.
- [ ] Formulário testado: sucesso (e-mail recebido), erro (mensagem + WhatsApp, dados preservados), validação por passo, antispam ativo.
- [ ] Links de WhatsApp, e-mail e LinkedIn funcionando no celular.
- [ ] JSON-LD válido no Teste de pesquisa aprimorada do Google. Prévia de compartilhamento correta (WhatsApp e LinkedIn).
- [ ] `sitemap.xml`, `robots.txt`, `llms.txt`, canônicos e 404 funcionando. `/obrigado/` com `noindex`.
- [ ] Navegação completa por teclado com foco visível. `prefers-reduced-motion` respeitado.
- [ ] Nenhum nome de cliente, valor captado, taxa de aprovação ou percentual de honorário publicado.
- [ ] Toda referência a condições públicas (Finep etc.) tem data de consulta e link oficial.

---

## 12. Decisões pendentes de Pedro

| # | Decisão | Bloqueia |
|---|---|---|
| # | Decisão | Situação em 06/12/2026 |
|---|---|---|
| 1 | H1 | ✔ "Fomento como estratégia" (seção 4.1) |
| 2 | Logotipo e foto | ✔ Recebidos e tratados (seção 6). Falta confirmar a versão negativa do logotipo |
| 3 | E-mail no domínio | ⏳ Domínio já é da empresa. Contratar Google Workspace e criar os registros (seção 9) |
| 4 | Atende fora do RS? | ✔ Sim, todo o Brasil |
| 5 | Integrar o formulário ao ClickUp? Em qual lista? | ⏳ Pendente |
| 6 | Publicar "Carteira de inovação" já, como conversa? | ⏳ Pendente (Fase 2) |
| 7 | Autorizações de casos (tarefa aberta no ClickUp) | ⏳ Pendente |
| 8 | Hospedagem na Vercel e acesso ao Registro.br (ID PEANE73) | ⏳ Confirmar acesso |

---

## 13. Prompt inicial para o Claude Code

```
Você vai construir o novo site da Argondizzo Consultoria e Fomento.

Leia primeiro, nesta ordem: CLAUDE.md, docs/blueprint.md e docs/conteudo-home.md.
Os arquivos de marca e imagem já estão em public/ (lista na seção 6 do blueprint).
O blueprint define estratégia, mapa do site, conteúdo das páginas, formulário,
design system, SEO, stack e critérios de aceite. O conteudo-home.md é a fonte
do texto da página inicial: use o texto como está, sem reescrever.

Escopo agora: somente a FASE 1 do blueprint (seção 3).

Antes de escrever código, me apresente:
1. o plano de implementação em etapas;
2. a lista de componentes e páginas;
3. as dúvidas que bloqueiam (as decisões marcadas [DECISÃO PEDRO]).
Para cada decisão pendente, use a opção recomendada no blueprint como padrão
provisório e deixe um comentário TODO no código.

Stack: Astro + TypeScript, CSS com os tokens da seção 6, coleções de conteúdo
em Markdown, função /api/lead com Resend e Turnstile, deploy na Vercel.

Ao terminar cada etapa, rode o build, confira os critérios da seção 11 que já
se aplicam e me mostre o que mudou.
```

// POST /api/lead — recebe o formulário de diagnóstico (blueprint, seção 5).
// 1. valida no servidor  2. confere honeypot e Turnstile  3. envia e-mail pelo Resend
// 4. (opcional) cria tarefa no ClickUp  5. responde 200 só depois que o e-mail foi aceito.
import type { APIRoute } from 'astro';
import {
  RESEND_API_KEY,
  LEAD_TO_EMAIL,
  LEAD_FROM_EMAIL,
  TURNSTILE_SECRET_KEY,
  CLICKUP_TOKEN,
  CLICKUP_LIST_ID,
} from 'astro:env/server';
import { CAMPOS, normalizar, validar, type Lead } from '../../lib/lead';
import { CONTATO } from '../../data/site';

export const prerender = false;

const ROTULOS: Record<(typeof CAMPOS)[number], string> = {
  tipo: 'O que a empresa quer fazer',
  descricao: 'Objetivo e o que precisa mudar',
  estagio: 'Estágio',
  investimento: 'Investimento estimado',
  prazo: 'Quando precisa decidir',
  faturamento: 'Faturamento anual',
  nome: 'Nome',
  empresa: 'Empresa',
  cargo: 'Cargo',
  email: 'E-mail',
  whatsapp: 'WhatsApp ou telefone',
  cidade: 'Cidade/UF',
  origem: 'Como conheceu a Argondizzo',
  indicacao: 'Quem indicou',
};

const json = (status: number, corpo: Record<string, unknown>) =>
  new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

const escaparHtml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const linhas = (lead: Lead) => CAMPOS.filter((c) => lead[c]).map((c) => [ROTULOS[c], lead[c]] as const);

async function lerCorpo(request: Request): Promise<{ dados: Record<string, unknown>; formularioHtml: boolean }> {
  const tipo = request.headers.get('content-type') ?? '';
  if (tipo.includes('application/json')) return { dados: await request.json(), formularioHtml: false };
  const form = await request.formData();
  return { dados: Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)])), formularioHtml: true };
}

async function verificarTurnstile(token: string, ip: string | null): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    // TODO(Pedro): cadastrar TURNSTILE_SECRET_KEY na Vercel. Sem ela, só o honeypot protege contra spam.
    console.warn('[lead] TURNSTILE_SECRET_KEY ausente: verificação antispam desligada.');
    return true;
  }
  if (!token) return false;
  const corpo = new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token });
  if (ip) corpo.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: corpo });
  const dados = (await r.json()) as { success?: boolean };
  return dados.success === true;
}

async function enviarEmail(lead: Lead): Promise<boolean> {
  // Remove espaços, quebras de linha e aspas que costumam vir junto ao colar a chave no painel.
  const chave = (RESEND_API_KEY ?? '').trim().replace(/^["']+|["']+$/g, '').trim();
  if (!chave) {
    console.error('[lead] RESEND_API_KEY ausente: e-mail não enviado.');
    return false;
  }
  const faixa = lead.investimento || 'faixa não informada';
  const assunto = `Diagnóstico | ${lead.empresa} | ${lead.tipo} | ${faixa}`;
  const itens = linhas(lead);
  const html = `<h2>Novo pedido de diagnóstico pelo site</h2><table cellpadding="6" style="border-collapse:collapse">${itens
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="border-bottom:1px solid #eee">${escaparHtml(k)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escaparHtml(v)}</td></tr>`,
    )
    .join('')}</table>`;
  const texto = itens.map(([k, v]) => `${k}: ${v}`).join('\n');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${chave}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      // Enquanto o domínio não estiver verificado no Resend, use o remetente de testes (onboarding@resend.dev).
      from: `Site Argondizzo <${LEAD_FROM_EMAIL || 'onboarding@resend.dev'}>`,
      to: [LEAD_TO_EMAIL || CONTATO.email],
      reply_to: lead.email,
      subject: assunto,
      html,
      text: texto,
    }),
  });
  if (!r.ok) {
    console.error('[lead] Resend recusou o envio:', r.status, await r.text());
    if (r.status === 401) {
      // Diagnóstico sem expor a chave: só o formato.
      console.error('[lead] Formato da chave:', {
        comecaComRe_: chave.startsWith('re_'),
        tamanho: chave.length,
        temCaracteresMascarados: /[*•…]/.test(chave),
        temEspacoInterno: /\s/.test(chave),
      });
    }
  }
  return r.ok;
}

async function criarTarefaClickUp(lead: Lead): Promise<void> {
  // TODO(Pedro): definir a lista de prospecção ("Estratégia e Vendas") e cadastrar CLICKUP_TOKEN e CLICKUP_LIST_ID.
  if (!CLICKUP_TOKEN || !CLICKUP_LIST_ID) return;
  try {
    const r = await fetch(`https://api.clickup.com/api/v2/list/${encodeURIComponent(CLICKUP_LIST_ID)}/task`, {
      method: 'POST',
      headers: { Authorization: CLICKUP_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `Diagnóstico site - ${lead.empresa}`,
        markdown_description: linhas(lead)
          .map(([k, v]) => `**${k}:** ${v}`)
          .join('\n\n'),
        tags: ['site'],
      }),
    });
    if (!r.ok) console.error('[lead] ClickUp recusou a tarefa:', r.status, await r.text());
  } catch (e) {
    // A tarefa é complementar: o e-mail já foi enviado, então não falhamos a resposta.
    console.error('[lead] Falha ao criar tarefa no ClickUp:', e);
  }
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  let corpo: Awaited<ReturnType<typeof lerCorpo>>;
  try {
    corpo = await lerCorpo(request);
  } catch {
    return json(400, { ok: false, erro: 'formato' });
  }
  const { dados, formularioHtml } = corpo;
  const falhar = (status: number, erro: string, extra: Record<string, unknown> = {}) =>
    formularioHtml ? redirect(`/diagnostico/?erro=${erro}`, 303) : json(status, { ok: false, erro, ...extra });

  // Honeypot: robôs preenchem o campo oculto. Respondemos como sucesso para não dar pistas.
  if (typeof dados.site_empresa === 'string' && dados.site_empresa.trim() !== '') {
    return formularioHtml ? redirect('/obrigado/', 303) : json(200, { ok: true });
  }

  const lead = normalizar(dados);
  const erros = validar(lead);
  if (Object.keys(erros).length) return falhar(422, 'validacao', { erros });

  const token = typeof dados['cf-turnstile-response'] === 'string' ? dados['cf-turnstile-response'] : '';
  let ip: string | null = null;
  try {
    ip = request.headers.get('x-real-ip') ?? clientAddress;
  } catch {
    ip = null;
  }
  if (!(await verificarTurnstile(token, ip))) return falhar(403, 'antispam');

  let enviado = false;
  try {
    enviado = await enviarEmail(lead);
  } catch (e) {
    console.error('[lead] Erro ao enviar e-mail:', e);
  }
  if (!enviado) return falhar(502, 'envio');

  await criarTarefaClickUp(lead);
  return formularioHtml ? redirect('/obrigado/', 303) : json(200, { ok: true });
};

export const ALL: APIRoute = () => json(405, { ok: false, erro: 'metodo' });

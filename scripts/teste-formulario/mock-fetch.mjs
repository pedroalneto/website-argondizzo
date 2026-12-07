// Mock de fetch para testar /api/lead sem chamar serviços externos.
import { appendFileSync } from 'node:fs';
const original = globalThis.fetch;
globalThis.fetch = async (url, opts = {}) => {
  const u = String(url);
  if (u.includes('api.resend.com')) {
    appendFileSync('/tmp/s/resend.log', opts.body + '\n');
    const falhar = (await import('node:fs')).existsSync('/tmp/s/falhar');
    return new Response(JSON.stringify(falhar ? { message: 'erro' } : { id: 'teste' }), { status: falhar ? 500 : 200 });
  }
  if (u.includes('challenges.cloudflare.com/turnstile/v0/siteverify')) {
    const body = String(opts.body);
    return new Response(JSON.stringify({ success: body.includes('response=ok') }), { status: 200 });
  }
  if (u.includes('api.clickup.com')) {
    appendFileSync('/tmp/s/clickup.log', opts.body + '\n');
    return new Response('{}', { status: 200 });
  }
  return original(url, opts);
};

# Teste do formulário sem serviços externos

`mock-fetch.mjs` substitui as chamadas ao Resend, ao Turnstile e ao ClickUp. Crie o arquivo `/tmp/s/falhar` para simular falha do Resend.

```
mkdir -p /tmp/s
RESEND_API_KEY=re_teste NODE_OPTIONS="--import ./scripts/teste-formulario/mock-fetch.mjs" npx astro dev --port 4400
node scripts/teste-formulario/fluxo.cjs   # validação por passo, falha (mensagem + WhatsApp, dados preservados) e sucesso
```

Os e-mails simulados ficam em `/tmp/s/resend.log`.

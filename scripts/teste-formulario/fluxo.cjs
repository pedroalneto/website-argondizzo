const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 800 } });
  const base = 'http://localhost:4400';
  await p.goto(base + '/diagnostico/');
  const f = p.locator('#diag-pagina');
  // 1. validação do passo 1
  await f.locator('[data-continuar]').first().click();
  console.log('erro tipo:', await f.locator('#diag-pagina-tipo-erro').textContent());
  console.log('erro descricao:', await f.locator('#diag-pagina-descricao-erro').textContent());
  console.log('foco em:', await p.evaluate(() => document.activeElement.name));
  await p.screenshot({ path: '/tmp/form-erro-360.png', fullPage: true });
  await f.locator('label.opcao', { hasText: 'Melhorar processo' }).click();
  await f.locator('textarea[name=descricao]').fill('Queremos integrar as balanças da linha de mistura com registro por lote.');
  await f.locator('select[name=estagio]').selectOption('Em operação, precisa evoluir');
  await f.locator('[data-passo="0"] [data-continuar]').click();
  console.log('passo atual:', await f.locator('[data-passo-atual]').textContent());
  await f.locator('select[name=prazo]').selectOption('3 a 6 meses');
  await f.locator('select[name=investimento]').selectOption('R$ 500 mil a R$ 2 milhões');
  await f.locator('[data-passo="1"] [data-continuar]').click();
  await f.locator('select[name=origem]').selectOption('Indicação');
  console.log('indicacao visível:', await f.locator('[data-indicacao]').isVisible());
  // envio com e-mail inválido
  await f.locator('input[name=nome]').fill('Ana');
  await f.locator('input[name=empresa]').fill('Alimentos Sul');
  await f.locator('input[name=email]').fill('ana@');
  await f.locator('[data-enviar]').click();
  console.log('erro email:', await f.locator('#diag-pagina-email-erro').textContent());
  await f.locator('input[name=email]').fill('ana@alimentossul.com.br');
  await p.screenshot({ path: '/tmp/form-passo3-360.png', fullPage: true });
  // 2. falha de envio
  fs.writeFileSync('/tmp/s/falhar', '1');
  await f.locator('[data-enviar]').click();
  await f.locator('[data-alerta]').waitFor({ state: 'visible' });
  console.log('alerta:', await f.locator('[data-alerta-texto]').textContent());
  console.log('whats erro:', decodeURIComponent(await f.locator('[data-alerta-whats]').getAttribute('href')));
  console.log('dados preservados:', await f.locator('input[name=nome]').inputValue(), '|', await f.locator('textarea[name=descricao]').inputValue().then(v=>v.slice(0,20)));
  await p.screenshot({ path: '/tmp/form-falha-360.png', fullPage: true });
  // 3. sucesso
  fs.unlinkSync('/tmp/s/falhar');
  await f.locator('[data-enviar]').click();
  await p.waitForURL('**/obrigado/');
  console.log('obrigado whats:', decodeURIComponent(await p.locator('[data-whats-obrigado]').getAttribute('href')));
  console.log('robots:', await p.locator('meta[name=robots]').getAttribute('content'));
  await p.screenshot({ path: '/tmp/obrigado-360.png', fullPage: true });
  await b.close();
})();

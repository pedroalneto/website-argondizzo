// Verificações automáticas dos critérios da seção 11 (uso: node scripts/verificar.mjs http://localhost:4321 / /servicos/ ...)
// Requer um servidor servindo dist/. Gera capturas em /tmp/capturas.
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
// Playwright vem do ambiente (global) ou do projeto.
const { chromium } = (() => { try { return require('playwright'); } catch { return createRequire('/opt/node-tools/node_modules/')('playwright'); } })();
const axeSrc = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const [base = 'http://localhost:4321', ...rotas] = process.argv.slice(2);
const caminhos = rotas.length ? rotas : ['/'];
mkdirSync('/tmp/capturas', { recursive: true });

const browser = await chromium.launch();
let falhas = 0;
for (const largura of [360, 1440]) {
  const page = await browser.newPage({ viewport: { width: largura, height: 800 } });
  for (const caminho of caminhos) {
    await page.goto(base + caminho, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const doc = document.documentElement;
      const rolagem = doc.scrollWidth > doc.clientWidth;
      const pequenos = [...document.querySelectorAll('a, button, input, select, textarea, summary, [role=button]')]
        .filter((el) => {
          const s = getComputedStyle(el);
          if (s.visibility === 'hidden' || s.display === 'none' || el.closest('[hidden]')) return false;
          if (el.classList.contains('pular-conteudo')) return false;
          const b = el.getBoundingClientRect();
          if (b.width === 0 && b.height === 0) return false;
          // links dentro de parágrafo (texto corrido) são isentos pelo WCAG 2.5.8
          if (el.tagName === 'A' && el.closest('p, li') && s.display === 'inline') return false;
          // rádio/checkbox dentro de um rótulo clicável: o alvo é o rótulo inteiro
          const rotulo = el.closest('label');
          if (rotulo && rotulo.getBoundingClientRect().height >= 44) return false;
          return b.height < 44 || b.width < 24;
        })
        .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`);
      const h1 = document.querySelectorAll('h1').length;
      return { rolagem, pequenos, h1 };
    });
    await page.addScriptTag({ content: axeSrc });
    const axe = await page.evaluate(async () => {
      // @ts-ignore
      const res = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] });
      return res.violations.map((v) => `${v.id}: ${v.nodes.length}x (${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')})`);
    });
    // rola a página para carregar imagens com loading="lazy" antes da captura
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    const nome = `${caminho.replace(/\//g, '_') || '_'}-${largura}`;
    await page.screenshot({ path: `/tmp/capturas/${nome}.png`, fullPage: true });
    const ok = !r.rolagem && r.pequenos.length === 0 && r.h1 === 1 && axe.length === 0;
    if (!ok) falhas++;
    console.log(`${ok ? 'OK ' : 'ERRO'} ${caminho} @${largura}px  rolagem-horizontal=${r.rolagem} h1=${r.h1}`);
    r.pequenos.forEach((p) => console.log('   alvo < 44px:', p));
    axe.forEach((a) => console.log('   axe:', a));
  }
  await page.close();
}
await browser.close();
process.exit(falhas ? 1 : 0);

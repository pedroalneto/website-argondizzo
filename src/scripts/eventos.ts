// Eventos de medição (blueprint, seção 10) no Vercel Web Analytics, sem cookies.
// Qualquer link com data-evento="nome" e data-origem="secao" é contado ao ser clicado.
import { track } from '@vercel/analytics';

document.addEventListener('click', (e) => {
  const alvo = (e.target as Element | null)?.closest<HTMLElement>('[data-evento]');
  if (!alvo) return;
  const nome = alvo.dataset.evento;
  if (nome) track(nome, { origem: alvo.dataset.origem ?? 'desconhecida' });
});

// Revelação suave ao rolar. Desligada com prefers-reduced-motion e sem efeito no que já está visível.
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduzir && 'IntersectionObserver' in window) {
  const obs = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revelado');
          obs.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -40px 0px' },
  );
  document.querySelectorAll('main .secao > .conteiner > *').forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add('revelar');
      obs.observe(el);
    }
  });
}

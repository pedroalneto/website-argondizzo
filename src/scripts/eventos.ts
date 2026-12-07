// Eventos de medição (blueprint, seção 10) no Vercel Web Analytics, sem cookies.
// Qualquer link com data-evento="nome" e data-origem="secao" é contado ao ser clicado.
import { track } from '@vercel/analytics';

document.addEventListener('click', (e) => {
  const alvo = (e.target as Element | null)?.closest<HTMLElement>('[data-evento]');
  if (!alvo) return;
  const nome = alvo.dataset.evento;
  if (nome) track(nome, { origem: alvo.dataset.origem ?? 'desconhecida' });
});

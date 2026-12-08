/** Converte **negrito** em <strong> e escapa o restante. Use com set:html. */
export const negrito = (texto: string): string =>
  texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Remove marcação Markdown simples para usar em JSON-LD. */
export const textoPuro = (md: string): string =>
  md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

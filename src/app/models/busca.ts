import type { Pedido } from './tipos';

// Deixa o texto comparável: minúsculas e sem acento ("Café" e "cafe" ficam iguais).
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

// O pedido aparece na busca se o termo estiver no nome do cliente ou em algum produto.
export function combinaComBusca(pedido: Pedido, termo: string): boolean {
  const procurado = normalizar(termo);
  if (procurado === '') return true;
  const textos = [pedido.cliente?.nome ?? 'Visitante', ...pedido.itens.map((item) => item.produto)];
  return textos.some((texto) => normalizar(texto).includes(procurado));
}

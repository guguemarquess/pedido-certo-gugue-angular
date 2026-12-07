import type { Cupom } from './tipos';

// Novo no Angular: os cupons que a loja aceita. O formulário de novo pedido
// confere o código digitado contra esta lista.
const CUPONS: readonly Cupom[] = [
  { tipo: 'percentual', codigo: 'BEMVINDO10', percentual: 10 },
  { tipo: 'valorFixo', codigo: 'DESCONTO20', valor: 20 },
];

// Maiúscula ou minúscula tanto faz: "bemvindo10" também vale.
export function buscarCupom(codigo: string): Cupom | undefined {
  const procurado = codigo.trim().toUpperCase();
  return CUPONS.find((cupom) => cupom.codigo === procurado);
}

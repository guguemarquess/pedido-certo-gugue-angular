import type { Pedido } from './tipos';

// Dados de exemplo para ver as telas antes de existir a API (etapa 5).
// Cobrem os casos que importam: cada status, visitante, cupom e frete grátis.
export const PEDIDOS_EXEMPLO: readonly Pedido[] = [
  { id: 1, cliente: { id: 1, nome: 'Ana Souza', email: 'ana@exemplo.com' }, itens: [{ produto: 'Café especial 250 g', precoUnitario: 34.9, quantidade: 2 }], regiao: 'sudeste', frete: 7.85, status: 'pendente', criadoEm: '2026-12-01T13:20:00.000Z' },
  { id: 2, cliente: { id: 2, nome: 'Bruno Lima', email: 'bruno@exemplo.com' }, itens: [{ produto: 'Moedor manual', precoUnitario: 189.9, quantidade: 1 }, { produto: 'Filtro de papel', precoUnitario: 12.5, quantidade: 2 }], regiao: 'nordeste', frete: 0, cupom: { tipo: 'percentual', codigo: 'BEMVINDO10', percentual: 10 }, pagamento: { tipo: 'cartao', final: '4242', parcelas: 3 }, status: 'pago', criadoEm: '2026-12-02T09:05:00.000Z' },
  { id: 3, cliente: null, itens: [{ produto: 'Caneca de cerâmica', precoUnitario: 45, quantidade: 1 }], regiao: 'norte', frete: 20.83, pagamento: { tipo: 'pix', chave: 'visitante@exemplo.com' }, status: 'enviado', criadoEm: '2026-12-03T18:40:00.000Z' },
  { id: 4, cliente: { id: 3, nome: 'Carla Mendes', email: 'carla@exemplo.com' }, itens: [{ produto: 'Prensa francesa', precoUnitario: 129, quantidade: 1 }], regiao: 'sul', frete: 7.85, cupom: { tipo: 'valorFixo', codigo: 'DESCONTO20', valor: 20 }, pagamento: { tipo: 'boleto', vencimento: '2026-12-08' }, status: 'entregue', criadoEm: '2026-11-28T11:00:00.000Z' },
  { id: 5, cliente: { id: 4, nome: 'Diego Rocha', email: 'diego@exemplo.com' }, itens: [{ produto: 'Café especial 250 g', precoUnitario: 34.9, quantidade: 1 }], regiao: 'centroOeste', frete: 12.5, status: 'cancelado', criadoEm: '2026-11-30T16:15:00.000Z' },
];

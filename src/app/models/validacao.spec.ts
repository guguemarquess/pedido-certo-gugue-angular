import { validarPedido } from './validacao';

const DO_SERVIDOR = {
  id: 7,
  cliente: null,
  itens: [{ produto: 'Chá', precoUnitario: '12.5', quantidade: 2 }],
  regiao: 'nordeste',
  frete: 15.98,
  status: 'pago',
  pagamento: { tipo: 'pix', chave: 'loja@exemplo.com' },
  criadoEm: '2026-12-07T10:00:00.000Z',
};

describe('validarPedido', () => {
  it('aceita um pedido correto e converte número escrito como texto', () => {
    const resultado = validarPedido(DO_SERVIDOR);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.valor.itens[0].precoUnitario).toBe(12.5);
  });

  it('junta todos os erros de uma vez', () => {
    const resultado = validarPedido({ ...DO_SERVIDOR, regiao: 'marte', status: 'perdido', itens: [] });
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) expect(resultado.erros.length).toBe(3);
  });

  it('recusa o que não é objeto', () => {
    expect(validarPedido('pedido').ok).toBe(false);
  });
});

import { buscarCupom } from './cupons';
import {
  calcularTotal, cancelar, contarPorStatus, criarPedido, detalharTotal, entregar, enviar, pagar, podeMudarPara,
} from './regras';
import type { Pedido } from './tipos';

// Um pedido de exemplo: 2 cafés de R$ 30 = R$ 60, região Sul (frete R$ 7,85).
function pedidoDeExemplo(): Pedido {
  const novo = criarPedido({ id: 1, nome: 'Ana Souza', email: 'ana@exemplo.com' }, [{ produto: 'Café', precoUnitario: 30, quantidade: 2 }], 'sul', undefined, '2026-12-07T10:00:00.000Z');
  return { ...novo, id: 1 };
}

const PIX = { tipo: 'pix', chave: 'ana@exemplo.com' } as const;

describe('Regra 1: criar pedido', () => {
  it('nasce pendente e com o frete calculado', () => {
    const pedido = pedidoDeExemplo();
    expect(pedido.status).toBe('pendente');
    expect(pedido.frete).toBe(7.85);
  });
});

describe('Regra 2: total', () => {
  it('soma itens e frete', () => {
    expect(calcularTotal(pedidoDeExemplo())).toBeCloseTo(67.85);
  });

  it('aplica cupom percentual sobre os itens, não sobre o frete', () => {
    const pedido = { ...pedidoDeExemplo(), cupom: buscarCupom('bemvindo10') };
    expect(detalharTotal(pedido)).toEqual({ subtotal: 60, desconto: 6, frete: 7.85, total: 61.85 });
  });

  it('cupom de valor fixo nunca deixa o total negativo', () => {
    const barato = { ...pedidoDeExemplo(), itens: [{ produto: 'Bala', precoUnitario: 5, quantidade: 1 }], frete: 0 };
    expect(calcularTotal({ ...barato, cupom: buscarCupom('DESCONTO20') })).toBe(0);
  });

  it('cupom que não existe não é encontrado', () => {
    expect(buscarCupom('INVENTADO')).toBeUndefined();
  });
});

describe('Regra 3: status', () => {
  it('segue pendente, pago, enviado, entregue', () => {
    const pago = pagar(pedidoDeExemplo(), PIX);
    if (!pago.ok) throw new Error('deveria pagar');
    expect(pago.valor.pagamento).toEqual(PIX);
    const enviado = enviar(pago.valor);
    if (!enviado.ok) throw new Error('deveria enviar');
    const entregue = entregar(enviado.valor);
    expect(entregue.ok && entregue.valor.status).toBe('entregue');
  });

  it('não envia um pedido que ainda não foi pago', () => {
    const resultado = enviar(pedidoDeExemplo());
    expect(resultado.ok).toBe(false);
  });

  it('não cancela depois de enviado', () => {
    const enviado: Pedido = { ...pedidoDeExemplo(), status: 'enviado' };
    expect(podeMudarPara(enviado, 'cancelado')).toBe(false);
    expect(cancelar(enviado).ok).toBe(false);
  });

  it('não altera o pedido original (cada mudança gera um novo)', () => {
    const original = pedidoDeExemplo();
    pagar(original, PIX);
    expect(original.status).toBe('pendente');
  });
});

describe('Painel', () => {
  it('conta por status, inclusive os zerados', () => {
    const pedidos: Pedido[] = [pedidoDeExemplo(), { ...pedidoDeExemplo(), id: 2, status: 'pago' }];
    expect(contarPorStatus(pedidos)).toEqual({ pendente: 1, pago: 1, enviado: 0, entregue: 0, cancelado: 0 });
  });
});

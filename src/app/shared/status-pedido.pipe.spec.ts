import { StatusPedidoPipe } from './status-pedido.pipe';

// O pipe é uma classe comum: dá para testar sem montar tela nenhuma.
describe('StatusPedidoPipe', () => {
  const pipe = new StatusPedidoPipe();

  it('traduz cada status para o texto que o cliente lê', () => {
    expect(pipe.transform('pendente')).toBe('Aguardando pagamento');
    expect(pipe.transform('pago')).toBe('Pago');
    expect(pipe.transform('enviado')).toBe('A caminho');
    expect(pipe.transform('entregue')).toBe('Entregue');
    expect(pipe.transform('cancelado')).toBe('Cancelado');
  });
});

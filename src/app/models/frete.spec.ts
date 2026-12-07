import { ehRegiao, Frete } from './frete';

describe('Frete', () => {
  it('cobra o valor da tabela abaixo de R$ 200', () => {
    expect(Frete.calcular('norte', 199.99)).toBe(20.83);
  });

  it('é grátis a partir de R$ 200, exatamente', () => {
    expect(Frete.calcular('norte', 200)).toBe(0);
  });

  it('só aceita regiões da tabela', () => {
    expect(ehRegiao('sul')).toBe(true);
    expect(ehRegiao('marte')).toBe(false);
    expect(ehRegiao(42)).toBe(false);
  });
});

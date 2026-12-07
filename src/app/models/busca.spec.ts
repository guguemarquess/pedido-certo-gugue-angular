import { combinaComBusca, normalizar } from './busca';
import { PEDIDOS_EXEMPLO } from './pedidos-exemplo';

describe('busca de pedidos', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(normalizar('  Café ESPECIAL ')).toBe('cafe especial');
  });

  it('acha pelo nome do cliente ou pelo produto', () => {
    const encontrados = (termo: string) => PEDIDOS_EXEMPLO.filter((p) => combinaComBusca(p, termo)).map((p) => p.id);
    expect(encontrados('cafe')).toEqual([1, 5]);
    expect(encontrados('bruno')).toEqual([2]);
    expect(encontrados('visitante')).toEqual([3]);
    expect(encontrados('')).toEqual([1, 2, 3, 4, 5]); // busca vazia mostra tudo
  });
});

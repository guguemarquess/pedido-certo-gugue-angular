// Tabela de frete por região, em reais. Não é exportada: de fora, só Frete.calcular.
const TABELA_DE_FRETE = {
  sul: 7.85,
  sudeste: 7.85,
  centroOeste: 12.5,
  norte: 20.83,
  nordeste: 15.98,
} as const;

// As regiões válidas são as próprias chaves da tabela: uma lista só, nunca duas.
export type Regiao = keyof typeof TABELA_DE_FRETE;

// Para montar o campo de seleção do formulário, com o nome que a pessoa lê.
export const REGIOES: readonly { valor: Regiao; nome: string }[] = [
  { valor: 'sul', nome: 'Sul' },
  { valor: 'sudeste', nome: 'Sudeste' },
  { valor: 'centroOeste', nome: 'Centro-Oeste' },
  { valor: 'norte', nome: 'Norte' },
  { valor: 'nordeste', nome: 'Nordeste' },
];

// Confere, enquanto o programa roda, se um valor vindo de fora é uma região atendida.
export function ehRegiao(valor: unknown): valor is Regiao {
  return typeof valor === 'string' && Object.hasOwn(TABELA_DE_FRETE, valor);
}

// A regra de frete é da loja, não de um pedido: por isso só membros static.
export class Frete {
  // Regra de negócio: frete grátis a partir deste subtotal, em reais.
  static readonly GRATIS_A_PARTIR_DE = 200;

  static calcular(regiao: Regiao, subtotal: number): number {
    return subtotal >= Frete.GRATIS_A_PARTIR_DE ? 0 : TABELA_DE_FRETE[regiao];
  }
}

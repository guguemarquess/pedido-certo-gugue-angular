// Os moldes do domínio: o formato de cada informação de um pedido.
import type { Regiao } from './frete';

export type { Regiao };

// Os status são uma lista "as const": dela sai o tipo (conferido antes de rodar)
// e ela mesma é usada na validação (enquanto roda). As duas nunca ficam diferentes.
export const STATUS_PEDIDO = ['pendente', 'pago', 'enviado', 'entregue', 'cancelado'] as const;

export type StatusPedido = (typeof STATUS_PEDIDO)[number];

// Uma ficha com um campo para cada status. Status novo = campo novo obrigatório.
export type PorStatus<Valor> = { [Status in StatusPedido]: Valor };

export interface Cliente {
  readonly id: number;
  nome: string;
  email: string;
}

export interface ItemPedido {
  produto: string;
  precoUnitario: number;
  quantidade: number;
}

export type ItemDetalhado = ItemPedido & { subtotal: number };

// O campo "tipo" diz qual é o formato do cupom, e cada formato tem os seus campos.
export type Cupom =
  | { tipo: 'percentual'; codigo: string; percentual: number }
  | { tipo: 'valorFixo'; codigo: string; valor: number };

export type Pagamento =
  | { tipo: 'pix'; chave: string }
  | { tipo: 'cartao'; final: string; parcelas: number }
  | { tipo: 'boleto'; vencimento: string };

export type RegraDeDesconto = (subtotal: number) => number;

// Nenhum campo muda (readonly): cada mudança gera um pedido novo, como um histórico de versões.
export interface Pedido {
  readonly id: number;
  readonly cliente: Cliente | null; // null = visitante, sem cadastro
  readonly itens: readonly ItemPedido[];
  readonly regiao: Regiao;
  readonly frete: number; // calculado na criação e gravado, como no checkout
  readonly cupom?: Cupom;
  readonly pagamento?: Pagamento; // só existe depois de pago
  readonly status: StatusPedido;
  // Novo no Angular: a data de criação, em ISO ("2026-12-07T10:30:00.000Z").
  // Guardar em ISO e formatar só na tela evita o erro de data que o professor apontou na aula.
  readonly criadoEm: string;
}

// O pedido antes de ganhar um id (é o servidor que dá o id, na etapa 5).
export type NovoPedido = Omit<Pedido, 'id'>;

// As regras de negócio do Pedido Certo. TypeScript puro: nada de Angular aqui,
// por isso dá para testar sem abrir o navegador.
import { Frete } from './frete';
import type {
  Cliente, Cupom, ItemDetalhado, ItemPedido, NovoPedido, Pagamento, Pedido,
  PorStatus, Regiao, RegraDeDesconto, StatusPedido,
} from './tipos';
import { falha, garantirExaustividade, sucesso, type Resultado } from './utilitarios';

export function somarItens(itens: readonly ItemPedido[]): number {
  return itens.reduce((soma, item) => soma + item.precoUnitario * item.quantidade, 0);
}

// Regra 1: todo pedido nasce "pendente", com o frete já calculado.
// Mudança em relação ao TypeScript: o id não é mais passado aqui, porque quem dá o id
// é o servidor (a API da etapa 5). Por isso a função devolve um NovoPedido.
export function criarPedido(
  cliente: Cliente | null,
  itens: readonly ItemPedido[],
  regiao: Regiao,
  cupom?: Cupom,
  criadoEm: string = new Date().toISOString(),
): NovoPedido {
  return { cliente, itens, regiao, frete: Frete.calcular(regiao, somarItens(itens)), cupom, status: 'pendente', criadoEm };
}

// Regra 2: total = itens - desconto + frete, e nunca fica negativo.
export function regraDoCupom(cupom: Cupom | undefined): RegraDeDesconto {
  if (!cupom) return () => 0;
  switch (cupom.tipo) {
    case 'percentual':
      return (subtotal) => subtotal * (cupom.percentual / 100);
    case 'valorFixo':
      // O desconto nunca passa do subtotal.
      return (subtotal) => Math.min(cupom.valor, subtotal);
    default:
      return garantirExaustividade(cupom);
  }
}

export type DetalheDoTotal = { subtotal: number; desconto: number; frete: number; total: number };

// Mudança em relação ao TypeScript: devolve um objeto com nomes, e não uma tupla,
// porque o HTML lê melhor "detalhe.frete" do que "detalhe[2]".
export function detalharTotal(pedido: NovoPedido): DetalheDoTotal {
  const subtotal = somarItens(pedido.itens);
  const desconto = regraDoCupom(pedido.cupom)(subtotal);
  const total = Math.max(0, subtotal - desconto + pedido.frete);
  return { subtotal, desconto, frete: pedido.frete, total };
}

export function calcularTotal(pedido: NovoPedido): number {
  return detalharTotal(pedido).total;
}

// Regra 3: pendente -> pago -> enviado -> entregue. Cancelar só antes de "enviado".
const PROXIMOS_STATUS: PorStatus<readonly StatusPedido[]> = {
  pendente: ['pago', 'cancelado'],
  pago: ['enviado', 'cancelado'],
  enviado: ['entregue'],
  entregue: [],
  cancelado: [],
};

// Novo no Angular: a tela pergunta "este botão fica ativo?" sem repetir a regra.
export function podeMudarPara(pedido: Pedido, novoStatus: StatusPedido): boolean {
  return PROXIMOS_STATUS[pedido.status].includes(novoStatus);
}

function mudarStatus(pedido: Pedido, novoStatus: StatusPedido): Resultado<Pedido> {
  if (!podeMudarPara(pedido, novoStatus)) {
    return falha(`Um pedido "${rotuloStatus(pedido.status)}" não pode passar para "${rotuloStatus(novoStatus)}"`);
  }
  return sucesso({ ...pedido, status: novoStatus });
}

export function pagar(pedido: Pedido, pagamento: Pagamento): Resultado<Pedido> {
  const resultado = mudarStatus(pedido, 'pago');
  return resultado.ok ? sucesso({ ...resultado.valor, pagamento }) : resultado;
}

export function enviar(pedido: Pedido): Resultado<Pedido> {
  return mudarStatus(pedido, 'enviado');
}

export function entregar(pedido: Pedido): Resultado<Pedido> {
  return mudarStatus(pedido, 'entregue');
}

export function cancelar(pedido: Pedido): Resultado<Pedido> {
  return mudarStatus(pedido, 'cancelado');
}

// Painel: quantos pedidos há em cada status, inclusive os que estão com zero.
export function contarPorStatus(pedidos: readonly Pedido[]): PorStatus<number> {
  const contagem: PorStatus<number> = { pendente: 0, pago: 0, enviado: 0, entregue: 0, cancelado: 0 };
  for (const pedido of pedidos) contagem[pedido.status] += 1;
  return contagem;
}

// Textos para exibir (o valor em reais saiu daqui: no Angular, quem formata é o pipe currency)

export function rotuloStatus(status: StatusPedido): string {
  switch (status) {
    case 'pendente':
      return 'Aguardando pagamento';
    case 'pago':
      return 'Pago';
    case 'enviado':
      return 'A caminho';
    case 'entregue':
      return 'Entregue';
    case 'cancelado':
      return 'Cancelado';
    default:
      return garantirExaustividade(status);
  }
}

export function descreverPagamento(pagamento: Pagamento | undefined): string {
  if (!pagamento) return 'Ainda não pago';
  switch (pagamento.tipo) {
    case 'pix':
      return `Pix (${pagamento.chave})`;
    case 'cartao':
      return `Cartão final ${pagamento.final} em ${pagamento.parcelas}x`;
    case 'boleto':
      return `Boleto com vencimento em ${pagamento.vencimento}`;
    default:
      return garantirExaustividade(pagamento);
  }
}

export function detalharItens(pedido: NovoPedido): ItemDetalhado[] {
  return pedido.itens.map((item) => ({ ...item, subtotal: item.precoUnitario * item.quantidade }));
}

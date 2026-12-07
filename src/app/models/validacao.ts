// Os dados que chegam da API são "unknown" (desconhecidos) até serem conferidos campo a campo.
// Nada de "any" (desliga a conferência) nem de "as Pedido" (finge que está certo sem olhar).
import { ehRegiao } from './frete';
import { STATUS_PEDIDO, type Cliente, type Cupom, type ItemPedido, type Pagamento, type Pedido, type StatusPedido } from './tipos';
import { falha, sucesso, type Resultado } from './utilitarios';

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function ehStatus(valor: unknown): valor is StatusPedido {
  return typeof valor === 'string' && (STATUS_PEDIDO as readonly string[]).includes(valor);
}

function lerTexto(valor: unknown, campo: string, erros: string[]): string {
  if (typeof valor === 'string' && valor.trim() !== '') return valor;
  erros.push(`${campo}: esperava um texto, recebi ${JSON.stringify(valor)}`);
  return '';
}

// Aceita número escrito como texto ("12.5"), comum em APIs, mas converte de verdade com Number().
function lerNumero(valor: unknown, campo: string, erros: string[]): number {
  const numero = typeof valor === 'string' && valor.trim() !== '' ? Number(valor) : valor;
  if (typeof numero === 'number' && Number.isFinite(numero) && numero >= 0) return numero;
  erros.push(`${campo}: esperava um número maior ou igual a zero, recebi ${JSON.stringify(valor)}`);
  return 0;
}

function lerCliente(valor: unknown, erros: string[]): Cliente | null {
  if (valor === null || valor === undefined) return null; // pedido de visitante
  if (!ehObjeto(valor)) {
    erros.push('cliente: esperava um objeto ou null');
    return null;
  }
  return {
    id: lerNumero(valor['id'], 'cliente.id', erros),
    nome: lerTexto(valor['nome'], 'cliente.nome', erros),
    email: lerTexto(valor['email'], 'cliente.email', erros),
  };
}

function lerItens(valor: unknown, erros: string[]): ItemPedido[] {
  if (!Array.isArray(valor) || valor.length === 0) {
    erros.push('itens: esperava uma lista com pelo menos um item');
    return [];
  }
  return valor.map((item: unknown, posicao) => {
    const campo = `itens[${posicao}]`;
    if (!ehObjeto(item)) {
      erros.push(`${campo}: esperava um objeto`);
      return { produto: '', precoUnitario: 0, quantidade: 0 };
    }
    const quantidade = lerNumero(item['quantidade'], `${campo}.quantidade`, erros);
    if (quantidade !== 0 && !Number.isInteger(quantidade)) {
      erros.push(`${campo}.quantidade: esperava um número inteiro, recebi ${quantidade}`);
    }
    return {
      produto: lerTexto(item['produto'], `${campo}.produto`, erros),
      precoUnitario: lerNumero(item['precoUnitario'], `${campo}.precoUnitario`, erros),
      quantidade,
    };
  });
}

// Novo no Angular: a API guarda pedidos já pagos, então cupom e pagamento também são conferidos.
function lerCupom(valor: unknown, erros: string[]): Cupom | undefined {
  if (valor === undefined || valor === null) return undefined;
  if (ehObjeto(valor) && valor['tipo'] === 'percentual') {
    return { tipo: 'percentual', codigo: lerTexto(valor['codigo'], 'cupom.codigo', erros), percentual: lerNumero(valor['percentual'], 'cupom.percentual', erros) };
  }
  if (ehObjeto(valor) && valor['tipo'] === 'valorFixo') {
    return { tipo: 'valorFixo', codigo: lerTexto(valor['codigo'], 'cupom.codigo', erros), valor: lerNumero(valor['valor'], 'cupom.valor', erros) };
  }
  erros.push(`cupom: formato desconhecido ${JSON.stringify(valor)}`);
  return undefined;
}

function lerPagamento(valor: unknown, erros: string[]): Pagamento | undefined {
  if (valor === undefined || valor === null) return undefined;
  if (ehObjeto(valor) && valor['tipo'] === 'pix') return { tipo: 'pix', chave: lerTexto(valor['chave'], 'pagamento.chave', erros) };
  if (ehObjeto(valor) && valor['tipo'] === 'cartao') {
    return { tipo: 'cartao', final: lerTexto(valor['final'], 'pagamento.final', erros), parcelas: lerNumero(valor['parcelas'], 'pagamento.parcelas', erros) };
  }
  if (ehObjeto(valor) && valor['tipo'] === 'boleto') return { tipo: 'boleto', vencimento: lerTexto(valor['vencimento'], 'pagamento.vencimento', erros) };
  erros.push(`pagamento: formato desconhecido ${JSON.stringify(valor)}`);
  return undefined;
}

// Junta todos os problemas antes de responder, em vez de parar no primeiro.
// Mudança em relação ao TypeScript: lá, todo pedido de fora tinha de chegar "pendente".
// Aqui a API é o nosso próprio banco de pedidos, então qualquer status válido é aceito.
export function validarPedido(dado: unknown): Resultado<Pedido> {
  if (!ehObjeto(dado)) return falha('pedido: esperava um objeto');

  const erros: string[] = [];
  const id = lerNumero(dado['id'], 'id', erros);
  const cliente = lerCliente(dado['cliente'], erros);
  const itens = lerItens(dado['itens'], erros);
  const frete = lerNumero(dado['frete'], 'frete', erros);
  const cupom = lerCupom(dado['cupom'], erros);
  const pagamento = lerPagamento(dado['pagamento'], erros);
  const criadoEm = lerTexto(dado['criadoEm'], 'criadoEm', erros);
  if (criadoEm && Number.isNaN(Date.parse(criadoEm))) erros.push(`criadoEm: ${JSON.stringify(criadoEm)} não é uma data`);

  const regiao = ehRegiao(dado['regiao']) ? dado['regiao'] : undefined;
  if (regiao === undefined) erros.push(`regiao: ${JSON.stringify(dado['regiao'])} não é uma região atendida`);

  const status = ehStatus(dado['status']) ? dado['status'] : undefined;
  if (status === undefined) erros.push(`status: ${JSON.stringify(dado['status'])} não é um status válido`);

  if (erros.length > 0 || regiao === undefined || status === undefined) return falha(...erros);
  return sucesso({ id, cliente, itens, regiao, frete, cupom, pagamento, status, criadoEm });
}

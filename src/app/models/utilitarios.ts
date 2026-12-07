// Ferramentas genéricas: não sabem nada de pedidos e serviriam para qualquer domínio.
// (Vieram sem mudança do Pedido Certo em TypeScript.)

// As operações que podem falhar devolvem um Resultado: "deu certo, aqui está o valor"
// ou "deu errado, aqui estão os motivos".
export type Sucesso<T> = { ok: true; valor: T };
export type Falha = { ok: false; erros: string[] };
export type Resultado<T> = Sucesso<T> | Falha;

export function sucesso<T>(valor: T): Sucesso<T> {
  return { ok: true, valor };
}

export function falha(...erros: string[]): Falha {
  return { ok: false, erros };
}

// Trava de segurança dos switch: só compila se todos os casos foram tratados.
export function garantirExaustividade(valor: never): never {
  throw new Error(`Caso não tratado: ${JSON.stringify(valor)}`);
}

import { Service, computed, inject, signal } from '@angular/core';
import { PEDIDOS_EXEMPLO } from '../models/pedidos-exemplo';
import { contarPorStatus } from '../models/regras';
import type { Pedido } from '../models/tipos';
import { Logger } from './log';

// A "fonte da verdade" dos pedidos: um só para o app inteiro.
// As telas leem daqui e pedem mudanças por aqui; ninguém guarda a própria cópia.
@Service()
export class PedidosService {
  private readonly log = inject(Logger);

  // Escondido: só o service muda a lista. De fora, só leitura.
  private readonly _pedidos = signal<readonly Pedido[]>(PEDIDOS_EXEMPLO); // na etapa 5, vem da API

  readonly pedidos = this._pedidos.asReadonly();
  readonly contagem = computed(() => contarPorStatus(this._pedidos()));

  constructor() {
    this.log.info(`${this._pedidos().length} pedidos de exemplo carregados`);
  }

  buscarPorId(id: number): Pedido | undefined {
    return this._pedidos().find((pedido) => pedido.id === id);
  }
}

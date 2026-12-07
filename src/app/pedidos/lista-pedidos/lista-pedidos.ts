import { Component, computed, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { PEDIDOS_EXEMPLO } from '../../models/pedidos-exemplo';
import { STATUS_PEDIDO, type Pedido, type StatusPedido } from '../../models/tipos';
import { StatusPedidoPipe } from '../../shared/status-pedido.pipe';
import { CardPedido } from '../card-pedido/card-pedido';

// Componente "inteligente" (de página): guarda o estado da tela e decide o que fazer.
@Component({
  selector: 'app-lista-pedidos',
  imports: [MatButtonToggleModule, CardPedido, StatusPedidoPipe],
  templateUrl: './lista-pedidos.html',
  styleUrl: './lista-pedidos.css',
})
export class ListaPedidos {
  protected readonly status = STATUS_PEDIDO; // as opções do filtro
  protected readonly pedidos = signal<readonly Pedido[]>(PEDIDOS_EXEMPLO); // na etapa 5, vem da API
  protected readonly filtro = signal<StatusPedido | 'todos'>('todos');
  protected readonly selecionado = signal<Pedido | null>(null);

  // A lista que aparece na tela: recalculada sempre que o filtro ou os pedidos mudam.
  protected readonly visiveis = computed(() => {
    const filtro = this.filtro();
    return filtro === 'todos' ? this.pedidos() : this.pedidos().filter((p) => p.status === filtro);
  });

  // Chamado quando um card emite "abrir". Na etapa 7, vira a navegação para /pedidos/:id.
  protected abrir(pedido: Pedido): void {
    this.selecionado.set(pedido);
  }
}

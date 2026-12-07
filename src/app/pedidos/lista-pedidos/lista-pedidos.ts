import { Component, computed, inject, signal } from '@angular/core';
import { PedidosService } from '../../core/pedidos.service';
import { STATUS_PEDIDO, type Pedido, type StatusPedido } from '../../models/tipos';
import { UiModule } from '../../shared/ui.module';
import { CardPedido } from '../card-pedido/card-pedido';

// Componente "inteligente" (de página): guarda o estado da tela e decide o que fazer.
// Os pedidos não moram mais aqui: vêm do PedidosService.
@Component({
  selector: 'app-lista-pedidos',
  imports: [UiModule, CardPedido],
  templateUrl: './lista-pedidos.html',
  styleUrl: './lista-pedidos.css',
})
export class ListaPedidos {
  private readonly servico = inject(PedidosService);

  protected readonly status = STATUS_PEDIDO; // as opções do filtro
  protected readonly filtro = signal<StatusPedido | 'todos'>('todos');
  protected readonly selecionado = signal<Pedido | null>(null);

  // A lista que aparece na tela: recalculada sempre que o filtro ou os pedidos mudam.
  protected readonly visiveis = computed(() => {
    const filtro = this.filtro();
    const pedidos = this.servico.pedidos();
    return filtro === 'todos' ? pedidos : pedidos.filter((p) => p.status === filtro);
  });

  // Chamado quando um card emite "abrir". Na etapa 7, vira a navegação para /pedidos/:id.
  protected abrir(pedido: Pedido): void {
    this.selecionado.set(pedido);
  }
}

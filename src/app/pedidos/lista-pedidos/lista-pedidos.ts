import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { APP_CONFIG } from '../../core/config';
import { PedidosService } from '../../core/pedidos.service';
import { combinaComBusca } from '../../models/busca';
import { STATUS_PEDIDO, type Pedido, type StatusPedido } from '../../models/tipos';
import { UiModule } from '../../shared/ui.module';
import { CardPedido } from '../card-pedido/card-pedido';

// Componente "inteligente" (de página): guarda o estado da tela e decide o que fazer.
// Os pedidos vêm do PedidosService, que busca na API.
@Component({
  selector: 'app-lista-pedidos',
  imports: [UiModule, ReactiveFormsModule, RouterLink, CardPedido],
  templateUrl: './lista-pedidos.html',
  styleUrl: './lista-pedidos.css',
})
export class ListaPedidos {
  protected readonly servico = inject(PedidosService);
  private readonly config = inject(APP_CONFIG);
  private readonly router = inject(Router);

  protected readonly status = STATUS_PEDIDO; // as opções do filtro
  protected readonly filtro = signal<StatusPedido | 'todos'>('todos');

  // O campo de busca. Cada tecla gera um valor; o pipe decide quais valem.
  protected readonly busca = new FormControl('', { nonNullable: true });
  private readonly termo = toSignal(
    this.busca.valueChanges.pipe(
      debounceTime(this.config.debounceMs), // espera a pessoa parar de digitar
      map((texto) => texto.trim()),
      distinctUntilChanged(),               // "cafe" e "cafe " não buscam duas vezes
    ),
    { initialValue: '' },
  );

  // A lista que aparece na tela: recalculada quando o filtro, a busca ou os pedidos mudam.
  protected readonly visiveis = computed(() => {
    const filtro = this.filtro();
    const termo = this.termo();
    return this.servico
      .pedidos()
      .filter((p) => filtro === 'todos' || p.status === filtro)
      .filter((p) => combinaComBusca(p, termo));
  });

  constructor() {
    this.servico.carregar(); // ao abrir a tela, busca os pedidos na API
  }

  // Chamado quando um card emite "abrir": vai para o detalhe, /pedidos/:id.
  protected abrir(pedido: Pedido): void {
    this.router.navigate(['/pedidos', pedido.id]);
  }
}

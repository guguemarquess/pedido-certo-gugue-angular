import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidosService } from '../core/pedidos.service';
import { calcularTotal } from '../models/regras';
import { STATUS_PEDIDO } from '../models/tipos';
import { UiModule } from '../shared/ui.module';

// O painel de resumo. Carregado sob demanda (loadComponent): quem nunca abre o painel
// nunca baixa este código.
@Component({
  selector: 'app-painel',
  imports: [UiModule, RouterLink],
  templateUrl: './painel.html',
  styleUrl: './painel.css',
})
export class Painel {
  protected readonly servico = inject(PedidosService);
  protected readonly status = STATUS_PEDIDO;

  // Faturamento: soma dos pedidos já pagos (pago, enviado ou entregue).
  protected readonly faturamento = computed(() =>
    this.servico
      .pedidos()
      .filter((p) => p.status === 'pago' || p.status === 'enviado' || p.status === 'entregue')
      .reduce((soma, p) => soma + calcularTotal(p), 0),
  );

  constructor() {
    this.servico.garantirCarregado();
  }
}

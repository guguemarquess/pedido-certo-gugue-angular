import { Component, computed, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { calcularTotal } from '../../models/regras';
import type { Pedido } from '../../models/tipos';
import { CorDoStatus } from '../../shared/cor-do-status.directive';
import { StatusPedidoPipe } from '../../shared/status-pedido.pipe';

// Componente "burro" (de apresentação): recebe um pedido e avisa quando clicam.
// Não busca dados nem muda nada: quem decide o que fazer é o componente pai.
@Component({
  selector: 'app-card-pedido',
  imports: [MatCardModule, MatButtonModule, CurrencyPipe, DatePipe, CorDoStatus, StatusPedidoPipe],
  templateUrl: './card-pedido.html',
  styleUrl: './card-pedido.css',
})
export class CardPedido {
  readonly pedido = input.required<Pedido>(); // entrada: o pai entrega o pedido
  readonly abrir = output<Pedido>();          // saída: o card avisa "clicaram em mim"

  // Recalcula sozinho quando o pedido muda (computed = valor derivado).
  readonly total = computed(() => calcularTotal(this.pedido()));
}

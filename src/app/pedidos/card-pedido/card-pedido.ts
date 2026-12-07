import { Component, computed, input, output } from '@angular/core';
import { calcularTotal } from '../../models/regras';
import type { Pedido } from '../../models/tipos';
import { UiModule } from '../../shared/ui.module';

// Componente "burro" (de apresentação): recebe um pedido e avisa quando clicam.
// Não busca dados nem muda nada: quem decide o que fazer é o componente pai.
@Component({
  selector: 'app-card-pedido',
  imports: [UiModule], // o kit traz Material, pipes e a diretiva de status
  templateUrl: './card-pedido.html',
  styleUrl: './card-pedido.css',
})
export class CardPedido {
  readonly pedido = input.required<Pedido>(); // entrada: o pai entrega o pedido
  readonly abrir = output<Pedido>();          // saída: o card avisa "clicaram em mim"

  // Recalcula sozinho quando o pedido muda (computed = valor derivado).
  readonly total = computed(() => calcularTotal(this.pedido()));
}

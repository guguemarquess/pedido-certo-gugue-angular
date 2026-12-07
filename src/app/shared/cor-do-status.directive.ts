import { Directive, input } from '@angular/core';
import type { StatusPedido } from '../models/tipos';

// Uso no HTML: <span [appCorDoStatus]="pedido.status">...</span>
// A diretiva põe no elemento a classe "status-pago", "status-cancelado"...
// As cores ficam num lugar só (styles.css): mudar a cor de "pago" muda em todas as telas.
@Directive({
  selector: '[appCorDoStatus]',
  host: {
    '[class]': '"etiqueta-status status-" + appCorDoStatus()',
  },
})
export class CorDoStatus {
  readonly appCorDoStatus = input.required<StatusPedido>();
}

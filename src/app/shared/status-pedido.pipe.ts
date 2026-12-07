import { Pipe, PipeTransform } from '@angular/core';
import { rotuloStatus } from '../models/regras';
import type { StatusPedido } from '../models/tipos';

// Uso no HTML: {{ pedido.status | statusPedido }}  ->  "pendente" vira "Aguardando pagamento".
// O pipe não tem regra própria: só chama a função que já existe em models (e já tem teste).
@Pipe({ name: 'statusPedido' })
export class StatusPedidoPipe implements PipeTransform {
  transform(status: StatusPedido): string {
    return rotuloStatus(status);
  }
}

import { NgModule } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CorDoStatus } from './cor-do-status.directive';
import { StatusPedidoPipe } from './status-pedido.pipe';

// Um "kit" de interface: em vez de cada componente importar 8 peças,
// importa só o UiModule e recebe todas. É o jeito antigo (NgModule) de agrupar,
// mantido aqui de propósito para mostrar que ele convive com os standalone.
const PECAS = [
  CurrencyPipe,
  DatePipe,
  MatButtonModule,
  MatButtonToggleModule,
  MatCardModule,
  MatIconModule,
  CorDoStatus,
  StatusPedidoPipe,
];

@NgModule({
  imports: PECAS,
  exports: PECAS,
})
export class UiModule {}

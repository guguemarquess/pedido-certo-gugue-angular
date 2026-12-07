import { NgModule } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { CorDoStatus } from './cor-do-status.directive';
import { StatusPedidoPipe } from './status-pedido.pipe';

// Um "kit" de interface: em vez de cada componente importar 10 peças,
// importa só o UiModule e recebe todas. É o jeito antigo (NgModule) de agrupar,
// mantido aqui de propósito para mostrar que ele convive com os standalone.
const PECAS = [
  CurrencyPipe,
  DatePipe,
  MatButtonModule,
  MatButtonToggleModule,
  MatCardModule,
  MatFormFieldModule,
  MatIconModule,
  MatInputModule,
  MatProgressBarModule,
  MatSelectModule,
  CorDoStatus,
  StatusPedidoPipe,
];

@NgModule({
  imports: PECAS,
  exports: PECAS,
})
export class UiModule {}

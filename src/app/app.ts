import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { ListaPedidos } from './pedidos/lista-pedidos/lista-pedidos';
import { NovoPedido } from './pedidos/novo-pedido/novo-pedido';

// O componente raiz: a "moldura" que fica sempre na tela.
// As telas de verdade (lista, detalhe, painel) entram no <router-outlet /> na etapa 7.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, ListaPedidos, NovoPedido],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly titulo = 'Pedido Certo';
}

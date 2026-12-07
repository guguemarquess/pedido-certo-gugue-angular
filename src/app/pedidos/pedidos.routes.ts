import type { Routes } from '@angular/router';
import { DetalhePedido } from './detalhe-pedido/detalhe-pedido';
import { ListaPedidos } from './lista-pedidos/lista-pedidos';
import { NovoPedido } from './novo-pedido/novo-pedido';

// As rotas filhas de /pedidos. Este arquivo (e as três telas) só é baixado
// quando alguém entra em /pedidos: é o loadChildren do app.routes.ts.
export const PEDIDOS_ROTAS: Routes = [
  { path: '', component: ListaPedidos, title: 'Pedidos | Pedido Certo' },
  { path: 'novo', component: NovoPedido, title: 'Novo pedido | Pedido Certo' }, // antes do :id, senão "novo" vira um id
  { path: ':id', component: DetalhePedido, title: 'Detalhe do pedido | Pedido Certo' },
];

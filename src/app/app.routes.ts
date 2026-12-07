import type { Routes } from '@angular/router';
import { autenticadoGuard } from './core/autenticado.guard';
import { Login } from './core/login/login';

// O mapa de telas do app. A ordem importa: o Angular usa a primeira rota que combinar.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pedidos' },
  { path: 'login', component: Login, title: 'Entrar | Pedido Certo' },
  {
    path: 'pedidos',
    canActivate: [autenticadoGuard],
    // Lazy loading: as telas de pedidos só são baixadas quando alguém abre /pedidos.
    loadChildren: () => import('./pedidos/pedidos.routes').then((m) => m.PEDIDOS_ROTAS),
  },
  {
    path: 'painel',
    canActivate: [autenticadoGuard],
    title: 'Painel | Pedido Certo',
    loadComponent: () => import('./painel/painel').then((m) => m.Painel),
  },
  { path: '**', redirectTo: 'pedidos' }, // endereço desconhecido volta para a lista
];

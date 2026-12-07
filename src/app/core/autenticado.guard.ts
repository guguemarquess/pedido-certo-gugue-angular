import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Sessao } from './sessao.service';

// Guard funcional: o "porteiro" das rotas. Roda antes de abrir a tela.
// Logado: deixa passar (true). Não logado: manda para /login, lembrando aonde a pessoa ia.
export const autenticadoGuard: CanActivateFn = (_rota, estado) => {
  if (inject(Sessao).logado()) return true;
  return inject(Router).createUrlTree(['/login'], { queryParams: { voltarPara: estado.url } });
};

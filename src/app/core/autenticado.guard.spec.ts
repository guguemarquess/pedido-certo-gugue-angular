import { TestBed } from '@angular/core/testing';
import { Router, UrlTree, provideRouter, type ActivatedRouteSnapshot, type RouterStateSnapshot } from '@angular/router';
import { autenticadoGuard } from './autenticado.guard';
import { Sessao } from './sessao.service';

// O guard usa inject(), então precisa rodar "dentro" do Angular: runInInjectionContext.
function rodarGuard(url: string) {
  const estado = { url } as RouterStateSnapshot;
  return TestBed.runInInjectionContext(() => autenticadoGuard({} as ActivatedRouteSnapshot, estado));
}

describe('autenticadoGuard', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('deixa passar quem está logado', () => {
    TestBed.inject(Sessao).entrar('Ana');
    expect(rodarGuard('/painel')).toBe(true);
  });

  it('manda para o login quem não está logado, lembrando aonde ia', () => {
    const resultado = rodarGuard('/painel');
    expect(resultado).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(resultado as UrlTree)).toBe('/login?voltarPara=%2Fpainel');
  });

  it('volta a barrar depois que a pessoa sai', () => {
    const sessao = TestBed.inject(Sessao);
    sessao.entrar('Ana');
    sessao.sair();
    expect(rodarGuard('/pedidos')).toBeInstanceOf(UrlTree);
  });
});

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Logger, SilencioLogger } from './core/log';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      // No teste não existe o app.config.ts: quem precisa de um Logger recebe o mudo.
      providers: [
        { provide: Logger, useClass: SilencioLogger },
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(), // HTTP de mentira: nenhuma chamada sai do teste
      ],
    }).compileComponents();
  });

  it('cria o componente raiz', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra o nome do produto na barra do topo', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;
    expect(tela.querySelector('h1')?.textContent).toContain('Pedido Certo');
  });
});

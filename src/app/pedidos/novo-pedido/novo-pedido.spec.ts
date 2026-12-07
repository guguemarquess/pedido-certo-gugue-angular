import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { provideLocalePtBr } from '../../core/locale';
import { Logger, SilencioLogger } from '../../core/log';
import { NovoPedido } from './novo-pedido';

// Teste de INTEGRAÇÃO: monta a tela de verdade e confere as peças trabalhando juntas:
// formulário -> validadores -> regras de negócio -> PedidosService -> HTTP -> navegação.
describe('NovoPedido (integração)', () => {
  let fixture: ComponentFixture<NovoPedido>;
  let http: HttpTestingController;
  let tela: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NovoPedido],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideLocalePtBr(), // o mesmo idioma do app de verdade
        { provide: Logger, useClass: SilencioLogger },
      ],
    });
    fixture = TestBed.createComponent(NovoPedido);
    http = TestBed.inject(HttpTestingController);
    tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  // O form é "protected" (só a tela usa); no teste, o colchete dá acesso a ele.
  const form = () => fixture.componentInstance['form'];
  const enviar = async () => {
    tela.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();
  };

  it('não envia nada e mostra os erros quando o formulário está vazio', async () => {
    await enviar();
    http.expectNone('/api/pedidos');
    expect(tela.textContent).toContain('Informe o nome.');
    expect(tela.textContent).toContain('Escolha a região.');
  });

  it('mostra a prévia com cupom e frete, salva com POST e abre o detalhe', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

    form().patchValue({ nome: 'Helena Costa', email: 'helena@exemplo.com', regiao: 'sul', cupom: 'desconto20' });
    form().controls.itens.at(0).patchValue({ produto: 'Moedor elétrico', precoUnitario: 150, quantidade: 1 });
    await fixture.whenStable();

    // 150,00 - 20,00 (DESCONTO20) + 7,85 (frete Sul) = 137,85
    expect(tela.querySelector('.previa')?.textContent).toContain('137,85');

    await enviar();
    const chamada = http.expectOne({ method: 'POST', url: '/api/pedidos' });
    expect(chamada.request.body.status).toBe('pendente');
    expect(chamada.request.body.cupom.codigo).toBe('DESCONTO20');
    chamada.flush({ ...chamada.request.body, id: 10 });
    await fixture.whenStable();

    expect(navegar).toHaveBeenCalledWith(['/pedidos', 10]);
  });
});

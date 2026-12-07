import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PEDIDOS_EXEMPLO } from '../models/pedidos-exemplo';
import { criarPedido } from '../models/regras';
import { Logger, SilencioLogger } from './log';
import { PedidosService } from './pedidos.service';

// HttpTestingController: um servidor de mentira. O teste vê cada chamada que o service
// faz (método, URL, corpo) e decide a resposta. Nenhuma requisição sai de verdade.
describe('PedidosService', () => {
  let servico: PedidosService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: Logger, useClass: SilencioLogger }],
    });
    servico = TestBed.inject(PedidosService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify()); // falha se sobrou alguma chamada sem resposta

  it('carrega os pedidos com GET e conta por status', () => {
    servico.carregar();
    expect(servico.carregando()).toBe(true);

    http.expectOne({ method: 'GET', url: '/api/pedidos' }).flush(PEDIDOS_EXEMPLO);

    expect(servico.carregando()).toBe(false);
    expect(servico.pedidos().length).toBe(5);
    expect(servico.contagem()).toEqual({ pendente: 1, pago: 1, enviado: 1, entregue: 1, cancelado: 1 });
  });

  it('deixa de fora o pedido quebrado e mantém os bons', () => {
    servico.carregar();
    const quebrado = { ...PEDIDOS_EXEMPLO[0], id: 99, status: 'perdido' };
    http.expectOne('/api/pedidos').flush([PEDIDOS_EXEMPLO[0], quebrado]);

    expect(servico.pedidos().map((p) => p.id)).toEqual([1]);
  });

  it('mostra uma mensagem quando a API falha', () => {
    servico.carregar();
    http.expectOne('/api/pedidos').flush('erro', { status: 500, statusText: 'Server Error' });

    expect(servico.erro()).toContain('Não foi possível carregar');
    expect(servico.carregando()).toBe(false);
  });

  it('cria com POST e acrescenta o pedido devolvido pelo servidor', () => {
    const novo = criarPedido(null, [{ produto: 'Caneca', precoUnitario: 45, quantidade: 1 }], 'sul', undefined, '2026-12-07T10:00:00.000Z');
    let criadoId = 0;
    servico.criar(novo).subscribe((p) => (criadoId = p.id));

    const chamada = http.expectOne({ method: 'POST', url: '/api/pedidos' });
    expect(chamada.request.body).toEqual(novo); // o corpo vai sem id: quem dá o id é o servidor
    chamada.flush({ ...novo, id: 10 });

    expect(criadoId).toBe(10);
    expect(servico.buscarPorId(10)?.status).toBe('pendente');
  });

  it('atualiza com PUT e troca o pedido na lista', () => {
    servico.carregar();
    http.expectOne('/api/pedidos').flush(PEDIDOS_EXEMPLO);

    const pago = { ...PEDIDOS_EXEMPLO[0], status: 'pago' as const };
    servico.atualizar(pago).subscribe();
    http.expectOne({ method: 'PUT', url: '/api/pedidos/1' }).flush(pago);

    expect(servico.buscarPorId(1)?.status).toBe('pago');
  });

  it('garantirCarregado só busca uma vez', () => {
    servico.garantirCarregado();
    http.expectOne('/api/pedidos').flush(PEDIDOS_EXEMPLO);
    servico.garantirCarregado();
    http.expectNone('/api/pedidos');
  });
});

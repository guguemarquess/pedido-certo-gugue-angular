import { Service, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { contarPorStatus } from '../models/regras';
import type { NovoPedido, Pedido } from '../models/tipos';
import { validarPedido } from '../models/validacao';
import { APP_CONFIG } from './config';
import { Logger } from './log';

// A "fonte da verdade" dos pedidos: um só para o app inteiro.
// As telas leem daqui e pedem mudanças por aqui; ninguém guarda a própria cópia.
@Service()
export class PedidosService {
  private readonly http = inject(HttpClient);
  private readonly log = inject(Logger);
  private readonly url = `${inject(APP_CONFIG).apiUrl}/pedidos`;

  // Escondidos: só o service muda. De fora, só leitura.
  private readonly _pedidos = signal<readonly Pedido[]>([]);
  private readonly _carregando = signal(false);
  private readonly _erro = signal<string | null>(null);
  private jaCarregou = false;

  readonly pedidos = this._pedidos.asReadonly();
  readonly carregando = this._carregando.asReadonly();
  readonly erro = this._erro.asReadonly();
  readonly contagem = computed(() => contarPorStatus(this._pedidos()));

  // GET /api/pedidos. O que chega é "unknown": cada pedido passa pelo validarPedido,
  // e os que vierem quebrados ficam de fora (com aviso no log), sem derrubar a tela.
  carregar(): void {
    this._carregando.set(true);
    this._erro.set(null);
    this.http.get<unknown[]>(this.url).subscribe({
      next: (resposta) => {
        const validos: Pedido[] = [];
        for (const dado of resposta) {
          const resultado = validarPedido(dado);
          if (resultado.ok) validos.push(resultado.valor);
          else this.log.aviso(`Pedido ignorado: ${resultado.erros.join('; ')}`);
        }
        this._pedidos.set(validos);
        this._carregando.set(false);
        this.jaCarregou = true;
        this.log.info(`${validos.length} pedidos carregados da API`);
      },
      error: (falha: unknown) => {
        this._erro.set('Não foi possível carregar os pedidos. A API está rodando?');
        this._carregando.set(false);
        this.log.erro('Falha no GET /pedidos', falha);
      },
    });
  }

  // Para quem abre um link direto (/pedidos/3 ou /painel): só busca se ainda não buscou.
  garantirCarregado(): void {
    if (!this.jaCarregou && !this._carregando()) this.carregar();
  }

  buscarPorId(id: number): Pedido | undefined {
    return this._pedidos().find((pedido) => pedido.id === id);
  }

  // POST /api/pedidos. O servidor devolve o pedido com o id que ele deu.
  criar(novo: NovoPedido): Observable<Pedido> {
    return this.http.post<unknown>(this.url, novo).pipe(
      map(conferir),
      tap((pedido) => {
        this._pedidos.update((lista) => [...lista, pedido]);
        this.log.info(`Pedido #${pedido.id} criado`);
      }),
    );
  }

  // PUT /api/pedidos/:id. Troca o pedido inteiro pela versão nova.
  atualizar(pedido: Pedido): Observable<Pedido> {
    return this.http.put<unknown>(`${this.url}/${pedido.id}`, pedido).pipe(
      map(conferir),
      tap((salvo) => {
        this._pedidos.update((lista) => lista.map((p) => (p.id === salvo.id ? salvo : p)));
        this.log.info(`Pedido #${salvo.id} agora está "${salvo.status}"`);
      }),
    );
  }
}

// A resposta do servidor também é conferida: se vier errada, vira erro (e não dado ruim na tela).
function conferir(dado: unknown): Pedido {
  const resultado = validarPedido(dado);
  if (!resultado.ok) throw new Error(`Resposta inválida da API: ${resultado.erros.join('; ')}`);
  return resultado.valor;
}

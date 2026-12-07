import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidosService } from '../../core/pedidos.service';
import { REGIOES } from '../../models/frete';
import {
  cancelar, descreverPagamento, detalharItens, detalharTotal, entregar, enviar, pagar, podeMudarPara,
} from '../../models/regras';
import type { Pedido, StatusPedido } from '../../models/tipos';
import type { Resultado } from '../../models/utilitarios';
import { UiModule } from '../../shared/ui.module';

type Acao = { rotulo: string; icone: string; status: StatusPedido };

@Component({
  selector: 'app-detalhe-pedido',
  imports: [UiModule, RouterLink],
  templateUrl: './detalhe-pedido.html',
  styleUrl: './detalhe-pedido.css',
})
export class DetalhePedido {
  protected readonly servico = inject(PedidosService);

  // O ":id" da URL chega aqui sozinho (withComponentInputBinding). Na URL tudo é texto.
  readonly id = input.required<string>();

  protected readonly pedido = computed(() => this.servico.buscarPorId(Number(this.id())));
  protected readonly total = computed(() => {
    const p = this.pedido();
    return p ? detalharTotal(p) : null;
  });
  protected readonly itens = computed(() => {
    const p = this.pedido();
    return p ? detalharItens(p) : [];
  });

  protected readonly acoes: readonly Acao[] = [
    { rotulo: 'Pagar', icone: 'payments', status: 'pago' },
    { rotulo: 'Enviar', icone: 'local_shipping', status: 'enviado' },
    { rotulo: 'Entregar', icone: 'inventory', status: 'entregue' },
    { rotulo: 'Cancelar', icone: 'block', status: 'cancelado' },
  ];

  protected readonly salvando = signal(false);
  protected readonly erro = signal<string | null>(null);

  protected readonly podeMudarPara = podeMudarPara; // a regra da etapa 2 decide se o botão fica ativo
  protected readonly descreverPagamento = descreverPagamento;

  constructor() {
    this.servico.garantirCarregado(); // se a pessoa abriu o link direto, ainda não há pedidos na memória
  }

  protected nomeDaRegiao(valor: string): string {
    return REGIOES.find((r) => r.valor === valor)?.nome ?? valor;
  }

  protected mudar(pedido: Pedido, status: StatusPedido): void {
    if (status === 'cancelado' && !confirm(`Cancelar o pedido #${pedido.id}? Não dá para desfazer.`)) return;

    const resultado = proximaVersao(pedido, status);
    if (!resultado.ok) {
      this.erro.set(resultado.erros.join(' '));
      return;
    }
    this.salvando.set(true);
    this.erro.set(null);
    this.servico.atualizar(resultado.valor).subscribe({
      next: () => this.salvando.set(false),
      error: () => {
        this.salvando.set(false);
        this.erro.set('Não foi possível salvar a mudança. Tente de novo.');
      },
    });
  }
}

// Usa as funções da etapa 2, que conferem a regra de novo (não confia só no botão desativado).
function proximaVersao(pedido: Pedido, status: StatusPedido): Resultado<Pedido> {
  switch (status) {
    case 'pago':
      // Pagamento simulado por Pix: num sistema real, viria do meio de pagamento.
      return pagar(pedido, { tipo: 'pix', chave: pedido.cliente?.email ?? 'visitante@pedidocerto.com' });
    case 'enviado':
      return enviar(pedido);
    case 'entregue':
      return entregar(pedido);
    case 'cancelado':
      return cancelar(pedido);
    case 'pendente':
      return { ok: false, erros: ['Um pedido não volta a ficar pendente.'] };
  }
}

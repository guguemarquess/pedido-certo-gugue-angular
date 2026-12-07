import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PedidosService } from '../../core/pedidos.service';
import { buscarCupom } from '../../models/cupons';
import { REGIOES, type Regiao } from '../../models/frete';
import { criarPedido, detalharTotal, type DetalheDoTotal } from '../../models/regras';
import type { ItemPedido } from '../../models/tipos';
import { UiModule } from '../../shared/ui.module';
import { cupomValido, inteiro, maiorQueZero, nomeCompleto } from '../validadores';

// Formulário reativo: o "molde" do formulário fica aqui no TypeScript,
// e o HTML só liga cada campo ao seu controle com formControlName.
@Component({
  selector: 'app-novo-pedido',
  imports: [UiModule, ReactiveFormsModule, RouterLink],
  templateUrl: './novo-pedido.html',
  styleUrl: './novo-pedido.css',
})
export class NovoPedido {
  private readonly fb = inject(FormBuilder).nonNullable; // nonNullable: reset volta ao valor inicial, nunca a null
  private readonly servico = inject(PedidosService);
  private readonly router = inject(Router);

  // A diretiva do <form>: ela guarda se o formulário "já foi enviado".
  private readonly diretiva = viewChild.required(FormGroupDirective);

  protected readonly regioes = REGIOES;
  protected readonly salvando = signal(false);
  protected readonly erroAoSalvar = signal<string | null>(null);

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, nomeCompleto]],
    email: ['', [Validators.required, Validators.email]],
    regiao: this.fb.control<Regiao | ''>('', Validators.required),
    itens: this.fb.array([this.novoItem()]), // FormArray: uma lista de grupos que cresce e diminui
    cupom: ['', cupomValido],
  });

  // Um item do pedido: produto, preço e quantidade, cada um com as suas regras.
  private novoItem() {
    return this.fb.group({
      produto: ['', Validators.required],
      precoUnitario: [0, [Validators.required, maiorQueZero]],
      quantidade: [1, [Validators.required, Validators.min(1), inteiro]],
    });
  }

  protected get itens() {
    return this.form.controls.itens;
  }

  protected adicionarItem(): void {
    this.itens.push(this.novoItem());
  }

  protected removerItem(posicao: number): void {
    if (this.itens.length > 1) this.itens.removeAt(posicao); // pedido sem item não existe
  }

  // O valor do formulário como signal: a prévia se recalcula a cada tecla.
  private readonly valor = toSignal(this.form.valueChanges.pipe(map(() => this.form.getRawValue())), {
    initialValue: this.form.getRawValue(),
  });

  // Prévia do total, usando as MESMAS regras da etapa 2 (frete, cupom, total nunca negativo).
  // Enquanto a região não é escolhida, não dá para saber o frete.
  protected readonly previa = computed((): DetalheDoTotal | null => {
    const v = this.valor();
    if (v.regiao === '') return null;
    return detalharTotal(criarPedido(null, itensValidos(v.itens), v.regiao, buscarCupom(v.cupom)));
  });

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // mostra as mensagens de erro de todos os campos
      return;
    }
    const v = this.form.getRawValue();
    if (v.regiao === '') return; // o required já barrou; isto só convence o TypeScript

    // Id provisório do cliente: num sistema real viria do cadastro.
    const cliente = { id: Date.now(), nome: v.nome.trim(), email: v.email.trim() };
    const novo = criarPedido(cliente, itensValidos(v.itens), v.regiao, buscarCupom(v.cupom));

    this.salvando.set(true);
    this.erroAoSalvar.set(null);
    this.servico.criar(novo).subscribe({
      next: (pedido) => {
        this.salvando.set(false);
        // resetForm (e não form.reset): também apaga a marca de "enviado",
        // senão o Material pinta todos os campos vazios de vermelho.
        this.diretiva().resetForm();
        this.router.navigate(['/pedidos', pedido.id]); // abre o detalhe do pedido recém-criado
      },
      error: () => {
        this.salvando.set(false);
        this.erroAoSalvar.set('Não foi possível salvar o pedido. Tente de novo.');
      },
    });
  }
}

// Só os itens já preenchidos entram na conta (o formulário pode estar pela metade).
function itensValidos(itens: { produto: string; precoUnitario: number; quantidade: number }[]): ItemPedido[] {
  return itens
    .map((i) => ({ produto: i.produto.trim(), precoUnitario: Number(i.precoUnitario), quantidade: Number(i.quantidade) }))
    .filter((i) => i.precoUnitario > 0 && Number.isInteger(i.quantidade) && i.quantidade >= 1);
}

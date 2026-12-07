import { Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Sessao } from '../sessao.service';

// Entrada simulada: basta digitar um nome.
// Esta tela é carregada de cara (não é lazy), então importa só as 4 peças que usa,
// e não o UiModule inteiro: senão o kit todo iria para o pacote inicial.
@Component({
  selector: 'app-login',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly sessao = inject(Sessao);
  private readonly router = inject(Router);

  // Vem da URL (?voltarPara=/painel) graças ao withComponentInputBinding.
  readonly voltarPara = input<string>();

  // O FormGroup é o que liga o <form> ao Angular. Sem ele, o Enter faria o envio
  // tradicional do navegador, que recarrega a página inteira.
  protected readonly form = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected entrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sessao.entrar(this.form.controls.nome.value.trim());
    this.router.navigateByUrl(this.voltarPara() ?? '/pedidos');
  }
}

import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { buscarCupom } from '../models/cupons';

// Validadores próprios do formulário de pedido. Cada um recebe o campo e devolve
// null (tudo certo) ou um objeto com o nome do erro, que o HTML usa para mostrar a mensagem.
// Campo vazio passa em todos: quem cobra "obrigatório" é o Validators.required.

function vazio(valor: unknown): boolean {
  return valor === null || valor === undefined || valor === '';
}

// Nome e sobrenome: pelo menos duas palavras com duas letras ou mais ("Ana Souza").
export const nomeCompleto: ValidatorFn = (campo: AbstractControl): ValidationErrors | null => {
  if (vazio(campo.value)) return null;
  const palavras = String(campo.value).trim().split(/\s+/).filter((p) => p.length >= 2);
  return palavras.length >= 2 ? null : { nomeCompleto: true };
};

// Preço: precisa ser maior que zero (Validators.min(0) aceitaria o zero).
export const maiorQueZero: ValidatorFn = (campo: AbstractControl): ValidationErrors | null => {
  if (vazio(campo.value)) return null;
  return Number(campo.value) > 0 ? null : { maiorQueZero: true };
};

// Quantidade: número inteiro (ninguém compra 1,5 moedor).
export const inteiro: ValidatorFn = (campo: AbstractControl): ValidationErrors | null => {
  if (vazio(campo.value)) return null;
  return Number.isInteger(Number(campo.value)) ? null : { inteiro: true };
};

// Cupom: opcional, mas se for digitado precisa existir na lista da loja.
export const cupomValido: ValidatorFn = (campo: AbstractControl): ValidationErrors | null => {
  if (vazio(campo.value) || String(campo.value).trim() === '') return null;
  return buscarCupom(String(campo.value)) ? null : { cupomInvalido: true };
};

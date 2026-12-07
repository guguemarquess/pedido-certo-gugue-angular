import { FormControl } from '@angular/forms';
import { cupomValido, inteiro, maiorQueZero, nomeCompleto } from './validadores';

// Um validador é uma função: recebe o campo e devolve null (ok) ou o erro.
const campo = (valor: unknown) => new FormControl(valor);

describe('validadores do formulário de pedido', () => {
  it('nomeCompleto exige nome e sobrenome', () => {
    expect(nomeCompleto(campo('Ana Souza'))).toBeNull();
    expect(nomeCompleto(campo('Ana'))).toEqual({ nomeCompleto: true });
    expect(nomeCompleto(campo('Ana S'))).toEqual({ nomeCompleto: true }); // "S" não conta como sobrenome
    expect(nomeCompleto(campo(''))).toBeNull(); // vazio é com o required
  });

  it('maiorQueZero recusa zero e negativos', () => {
    expect(maiorQueZero(campo(0.01))).toBeNull();
    expect(maiorQueZero(campo(0))).toEqual({ maiorQueZero: true });
    expect(maiorQueZero(campo(-5))).toEqual({ maiorQueZero: true });
  });

  it('inteiro recusa quantidade quebrada', () => {
    expect(inteiro(campo(2))).toBeNull();
    expect(inteiro(campo(1.5))).toEqual({ inteiro: true });
  });

  it('cupomValido aceita vazio e cupons da loja, em qualquer caixa', () => {
    expect(cupomValido(campo(''))).toBeNull();
    expect(cupomValido(campo('bemvindo10'))).toBeNull();
    expect(cupomValido(campo('DESCONTO20'))).toBeNull();
    expect(cupomValido(campo('FRETEGRATIS'))).toEqual({ cupomInvalido: true });
  });
});

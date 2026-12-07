import { DEFAULT_CURRENCY_CODE, LOCALE_ID, type Provider } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

// Ensina o Angular a escrever datas e números em português (vírgula, dia/mês/ano).
registerLocaleData(localePt);

// Os providers de idioma num lugar só: o app.config.ts e os testes usam a mesma função,
// então o teste vê a tela exatamente como o usuário ("R$ 137,85", e não "$137.85").
export function provideLocalePtBr(): Provider[] {
  return [
    { provide: LOCALE_ID, useValue: 'pt-BR' },          // datas e números no formato brasileiro
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' }, // o pipe currency usa real por padrão
  ];
}

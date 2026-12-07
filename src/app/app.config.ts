import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { ConsoleLogger, Logger } from './core/log';

// Ensina o Angular a escrever datas e números em português (vírgula, dia/mês/ano).
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()), // parâmetros da URL viram input() dos componentes
    provideHttpClient(withFetch()),                     // libera o HttpClient (GET, POST, PUT)
    { provide: LOCALE_ID, useValue: 'pt-BR' },          // datas e números no formato brasileiro
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' }, // o pipe currency usa real por padrão
    { provide: Logger, useClass: ConsoleLogger },        // "quando pedirem um Logger, entregue o ConsoleLogger"
  ],
};

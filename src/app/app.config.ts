import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideLocalePtBr } from './core/locale';
import { ConsoleLogger, Logger } from './core/log';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()), // parâmetros da URL viram input() dos componentes
    provideHttpClient(withFetch()),                     // libera o HttpClient (GET, POST, PUT)
    provideLocalePtBr(),                                // datas e reais no formato brasileiro
    { provide: Logger, useClass: ConsoleLogger },       // "quando pedirem um Logger, entregue o ConsoleLogger"
  ],
};

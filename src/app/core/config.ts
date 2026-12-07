import { InjectionToken } from '@angular/core';

// As configurações do app num lugar só, como um painel de admin.
export interface AppConfig {
  apiUrl: string;     // onde está a API (o proxy leva /api para a porta 3000)
  debounceMs: number; // quanto a busca espera a pessoa parar de digitar
}

export const CONFIG_PADRAO: AppConfig = {
  apiUrl: '/api',
  debounceMs: 300,
};

// A "etiqueta" para pedir essas configurações: inject(APP_CONFIG).
// AppConfig é só um tipo (some depois de compilar), então precisa de um token para ser injetado.
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  factory: () => CONFIG_PADRAO, // se ninguém disser outra coisa, valem estas
});

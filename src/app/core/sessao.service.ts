import { Service, computed, signal } from '@angular/core';

const CHAVE = 'pedido-certo:usuario';

// Login simulado: guarda só o nome de quem entrou, na sessionStorage do navegador
// (some quando a aba fecha). Não há senha nem servidor: é para demonstrar o guard.
@Service()
export class Sessao {
  private readonly _usuario = signal<string | null>(sessionStorage.getItem(CHAVE));

  readonly usuario = this._usuario.asReadonly();
  readonly logado = computed(() => this._usuario() !== null);

  entrar(nome: string): void {
    sessionStorage.setItem(CHAVE, nome);
    this._usuario.set(nome);
  }

  sair(): void {
    sessionStorage.removeItem(CHAVE);
    this._usuario.set(null);
  }
}

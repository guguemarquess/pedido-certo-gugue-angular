import { Injectable } from '@angular/core';

// O CONTRATO: todo logger precisa saber registrar informação, aviso e erro.
// Quem usa pede "um Logger" e não sabe (nem precisa saber) qual versão recebeu.
export abstract class Logger {
  abstract info(mensagem: string): void;
  abstract aviso(mensagem: string): void;
  abstract erro(mensagem: string, detalhe?: unknown): void;
}

// Versão 1: escreve no console do navegador (aba Console do DevTools).
@Injectable()
export class ConsoleLogger extends Logger {
  info(mensagem: string): void {
    console.info(`[pedido-certo] ${mensagem}`);
  }
  aviso(mensagem: string): void {
    console.warn(`[pedido-certo] ${mensagem}`);
  }
  erro(mensagem: string, detalhe?: unknown): void {
    console.error(`[pedido-certo] ${mensagem}`, detalhe ?? '');
  }
}

// Versão 2: não escreve nada. Usada nos testes, para não poluir a saída.
@Injectable()
export class SilencioLogger extends Logger {
  info(): void {}
  aviso(): void {}
  erro(): void {}
}

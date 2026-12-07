import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Sessao } from './core/sessao.service';

// O componente raiz: a "moldura" que fica sempre na tela (a barra do topo).
// As telas entram no <router-outlet />, conforme a URL.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatIconModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly titulo = 'Pedido Certo';
  protected readonly sessao = inject(Sessao);
  private readonly router = inject(Router);

  protected sair(): void {
    this.sessao.sair();
    this.router.navigate(['/login']);
  }
}

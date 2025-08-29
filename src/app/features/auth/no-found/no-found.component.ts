import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule, MatButtonModule],
  template: `
    <div class="not-found-container">
      <h1>404</h1>
      <h2>Página no encontrada</h2>
      <p>La página que buscas no existe o fue movida.</p>
      <button mat-raised-button color="primary" routerLink="/">
        Volver al inicio
      </button>
    </div>
  `,
  styles: [
    `
      .not-found-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100vh;
        text-align: center;
        color: #333;
      }

      h1 {
        font-size: 6rem;
        margin: 0;
        color: #1976d2;
      }

      h2 {
        margin: 10px 0;
      }

      p {
        margin-bottom: 20px;
        font-size: 1.2rem;
      }
    `,
  ],
})
export class NotFoundComponent {}

// app.component.ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav style="display:flex;gap:1rem;margin-bottom:1rem;">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a routerLink="/employees" routerLinkActive="active">Employees</a>
      <a routerLink="/contact-us" routerLinkActive="active">Contact us</a>
    </nav>
    <router-outlet />
  `
})
export class App {}
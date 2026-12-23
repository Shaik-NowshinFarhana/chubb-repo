import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../auth';
import { TicketService } from '../ticket';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  protected auth = inject(Auth);
  protected ticketService = inject(TicketService);

  testProtectedApi(): void {
    this.auth.getCurrentUserProfile().subscribe({
      next: (res) => alert(`Authorized as ${res.username}`),
      error: (err) => console.error('Protected request failed:', err.status),
    });
  }

  resolve(id: string): void {
    this.ticketService.resolveTicket(id);
  }
}
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Ticket } from '../models';
import { TicketService } from '../ticket';
import { Auth } from '../auth';

@Component({
  selector: 'app-ticket-details',
  imports: [RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css',
})
export class TicketDetails {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  protected auth = inject(Auth);

  private resolvedId = signal<string | null>(null);

  ticket = computed<Ticket | null>(() => {
    const id = this.resolvedId();
    return id ? (this.ticketService.getTicketById(id) ?? null) : null;
  });

  constructor() {
    this.route.data.subscribe((data) => {
      const resolved = data['ticket'] as Ticket | null;
      this.resolvedId.set(resolved?.id ?? null);
    });
  }

  resolve(id: string): void {
    this.ticketService.resolveTicket(id);
  }
}
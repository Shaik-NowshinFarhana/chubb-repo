import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TicketService } from '../ticket';
import { Auth } from '../auth';

@Component({
  selector: 'app-tickets',
  imports: [RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {
  private ticketService = inject(TicketService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  protected auth = inject(Auth);

  selectedPriority = signal<string>('All');

  filteredTickets = computed(() => {
    const priority = this.selectedPriority();
    const list = this.ticketService.tickets();
    return priority === 'All' ? list : list.filter((t) => t.priority === priority);
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      this.selectedPriority.set(params.get('priority') || 'All');
    });
  }

  onPriorityChange(priority: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { priority: priority === 'All' ? null : priority },
      queryParamsHandling: 'merge',
    });
  }

  resolve(id: string): void {
    this.ticketService.resolveTicket(id);
  }
}
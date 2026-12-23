import { Injectable, computed, inject, signal } from '@angular/core';
import { Ticket } from './models';
import { Auth } from './auth';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private auth = inject(Auth);

  private ticketsSignal = signal<Ticket[]>([
    { id: 'TKT-101', title: 'VPN connection drops frequently', description: 'Disconnects every 15 mins on Windows 11.', priority: 'High', status: 'Open' },
    { id: 'TKT-102', title: 'Password reset for payroll portal', description: 'Locked after failed sign-in attempts.', priority: 'Medium', status: 'Open' },
    { id: 'TKT-103', title: 'Request second monitor setup', description: 'Needs HDMI monitor at desk 4B.', priority: 'Low', status: 'Resolved' },
    { id: 'TKT-104', title: 'Production email gateway delayed', description: 'External emails delayed by 20+ mins.', priority: 'High', status: 'Open' },
    { id: 'TKT-105', title: 'Install Node.js LTS on laptop', description: 'Needs Node.js LTS and npm access.', priority: 'Medium', status: 'Resolved' },
    { id: 'TKT-106', title: 'Update Slack profile photo permissions', description: 'Blocked by workspace policy.', priority: 'Low', status: 'Open' },
  ]);

  readonly tickets = this.ticketsSignal.asReadonly();
  readonly totalCount = computed(() => this.ticketsSignal().length);
  readonly openCount = computed(() => this.ticketsSignal().filter((t) => t.status === 'Open').length);
  readonly resolvedCount = computed(() => this.ticketsSignal().filter((t) => t.status === 'Resolved').length);

  getTicketById(id: string): Ticket | undefined {
    return this.ticketsSignal().find((t) => t.id.toLowerCase() === id.toLowerCase());
  }

  resolveTicket(id: string): boolean {
    if (!this.auth.isAdmin()) return false;
    let updated = false;
    this.ticketsSignal.update((list) =>
      list.map((ticket) => {
        if (ticket.id === id && ticket.status === 'Open') {
          updated = true;
          return { ...ticket, status: 'Resolved' };
        }
        return ticket;
      })
    );
    return updated;
  }
}
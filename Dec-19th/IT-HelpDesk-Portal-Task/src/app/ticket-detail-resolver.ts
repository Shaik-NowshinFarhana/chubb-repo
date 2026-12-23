import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { map, timer } from 'rxjs';
import { Ticket } from './models';
import { TicketService } from './ticket';

export const ticketDetailResolver: ResolveFn<Ticket | null> = (route) => {
  const ticketService = inject(TicketService);
  const id = route.paramMap.get('id') ?? '';
  return timer(3000).pipe(map(() => ticketService.getTicketById(id) ?? null));
};
import { Component, inject } from '@angular/core';
import { TicketService } from '../ticket';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary {
  protected ticketService = inject(TicketService);
}
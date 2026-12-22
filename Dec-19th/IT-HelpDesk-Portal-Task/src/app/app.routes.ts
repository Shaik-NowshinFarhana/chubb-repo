import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Tickets } from './tickets/tickets';
import { TicketDetails } from './ticket-details/ticket-details';
import { Summary } from './summary/summary';
import { Admin } from './admin/admin';
import { AccessDenied } from './access-denied/access-denied';
import { authGuard } from './auth.guard';
import { adminGuard } from './admin.guard';
import { ticketDetailResolver } from './ticket-detail.resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tickets', pathMatch: 'full' },
      { path: 'tickets', component: Tickets },
      {
        path: 'tickets/:id',
        component: TicketDetails,
        resolve: { ticket: ticketDetailResolver },
      },
      { path: 'summary', component: Summary },
    ],
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard, adminGuard],
  },
  { path: 'access-denied', component: AccessDenied },
  { path: '**', redirectTo: 'home' },
];
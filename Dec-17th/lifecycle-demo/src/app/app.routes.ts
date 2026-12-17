import { Routes } from '@angular/router';
import { Employee } from './employee/employee';
import { Highlight } from './highlight';

export const routes: Routes = [
  { path: 'employee', component: Employee },
  { path: 'highlight', component: Highlight }
];

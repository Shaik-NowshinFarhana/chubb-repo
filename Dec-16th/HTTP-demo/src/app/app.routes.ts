import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Postmanagement } from './postmanagement';
export const routes: Routes = [
  { path: 'users', component: Users },
  { path: 'posts', component: Postmanagement }
];

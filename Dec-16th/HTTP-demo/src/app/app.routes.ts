import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Postmanagement } from './postmanagement';
import { UserSearch } from './user-search/user-search';
import { UserSearchService } from './user-search';
import { DebounceDemonstration } from './debounce-demonstration/debounce-demonstration';
export const routes: Routes = [
  { path: 'users', component: Users },
  { path: 'posts', component: Postmanagement },
  { path: 'user-search', component: UserSearch },
  { path: 'debounce-demonstration', component: DebounceDemonstration },
  
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];

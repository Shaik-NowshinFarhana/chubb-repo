import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { PostManagement } from './post-management/post-management';
import { UserSearch } from './user-search/user-search';
import { DebounceDemonstration } from './debounce-demonstration/debounce-demonstration';
import { UserService } from './user-service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Users,UserSearch],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  protected readonly title = signal('HTTP-demo');
  private userService = inject(UserService);

 loadAllUsers() {
  this.userService.getUsers().subscribe({
    next: (allUsers) => {
      console.log('All users count:', allUsers.length);
    },
    error: (err) => {
      console.error('Failed to load users:', err);
    },
  });
}
}
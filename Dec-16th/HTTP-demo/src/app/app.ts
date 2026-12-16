import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { PostManagement } from './post-management/post-management';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Users, PostManagement],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('HTTP-demo');
}
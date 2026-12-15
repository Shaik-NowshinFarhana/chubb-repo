import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { BehaviorSubject } from 'rxjs';


@Component({
  imports: [RouterOutlet, RxjsDemo, BehaviorSubject],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('NotificationSystem');
}



import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{Score} from './score/score';
@Component({
  imports: [RouterOutlet, Score],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cricketScore');
}

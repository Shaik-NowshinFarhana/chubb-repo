import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter'; 
import { Payroll } from './payroll/payroll';
@Component({
  imports: [RouterOutlet, Counter, Payroll],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Testing-demo');
}

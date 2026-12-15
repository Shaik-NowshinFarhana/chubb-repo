import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{Shoppingcart}from'./shoppingcart/shoppingcart';
  
@Component({
  imports: [RouterOutlet, Shoppingcart],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ShoppingCart-BehaviourSubject');
}

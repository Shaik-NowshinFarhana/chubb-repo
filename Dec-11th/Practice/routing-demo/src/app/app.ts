import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';
import { ProductList } from './product-list/product-list'; 

@Component({
  imports: [RouterOutlet, RouterLink, ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {



}

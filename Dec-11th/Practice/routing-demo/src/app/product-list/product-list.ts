import { Component } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  imports: [],
  standalone: true,
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products: Product[] = [
{ id: 101, name: 'Laptop', price: 55000 },
    { id: 102, name: 'Smartphone', price: 25000 },
    { id: 103, name: 'Monitor', price: 12000 },
    { id: 104, name: 'Keyboard', price: 1500 },
    { id: 105, name: 'Mouse', price: 800 },
  ];
}

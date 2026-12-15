import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, description: '15.6-inch display, 16GB RAM, 512GB SSD' },
    { id: 102, name: 'Smartphone', price: 25000, description: '6.5-inch AMOLED, 128GB storage, 5G' },
    { id: 103, name: 'Monitor', price: 12000, description: '24-inch Full HD IPS display, 75Hz' },
    { id: 104, name: 'Keyboard', price: 1500, description: 'Mechanical backlit wireless keyboard' },
    { id: 105, name: 'Mouse', price: 800, description: 'Ergonomic wireless optical mouse' },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}

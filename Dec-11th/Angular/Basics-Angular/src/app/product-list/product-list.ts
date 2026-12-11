import { Component, signal } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export type CategoryType = 'Electronics' | 'Accessories' | 'Furniture';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  showProducts = signal(true);
  selectedCategory = signal<CategoryType>('Electronics');

  products = signal<Product[]>([
    { id: 101, name: 'Laptop', price: 55000, stock: 10 },
    { id: 102, name: 'Smartphone', price: 25000, stock: 3 },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0 },
    { id: 104, name: 'Monitor', price: 12000, stock: 15 },
    { id: 105, name: 'Mouse', price: 800, stock: 2 },
  ]);

  toggleProductsVisibility() {
    this.showProducts.update((visible) => !visible);
  }

  deleteProduct(productId: number) {
    this.products.update((items) => items.filter((item) => item.id !== productId));
  }

  clearAllProducts() {
    this.products.set([]);
  }

  selectCategory(category: CategoryType) {
    this.selectedCategory.set(category);
  }
}
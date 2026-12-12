import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductDetails } from '../product-details/product-details';
import { ProductService } from '../product.service';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductDetails, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private productService = inject(ProductService);
  products: Product[] = this.productService.getProducts();
}
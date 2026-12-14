// import { Component, inject } from '@angular/core';
// import { ActivatedRoute, RouterLink } from '@angular/router';
// import { CurrencyPipe } from '@angular/common';
// import { Product, ProductService } from '../product.service';

// @Component({
//   selector: 'app-product-details',
//   standalone: true,
//   imports: [CurrencyPipe, RouterLink],
//   templateUrl: './product-details.html',
//   styleUrl: './product-details.css',
// })
// export class ProductDetails {
//   private route = inject(ActivatedRoute);
//   private productService = inject(ProductService);

//   import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-products',
//   imports: [RouterLink],
//   templateUrl: './products.html',
//   styleUrl: './products.css'
// })
// export class Products {

//   products = [
//     { id: 101, name: 'Laptop', price: 55000 },
//     { id: 102, name: 'Smartphone', price: 25000 },
//     { id: 103, name: 'Monitor', price: 12000 },
//     { id: 104, name: 'Keyboard', price: 1500 },
//     { id: 105, name: 'Mouse', price: 800 }
//   ];

//   constructor() {
//     const id = Number(this.route.snapshot.paramMap.get('id'));
//     this.product = this.productService.getProductById(id);
//   }


// }


import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  route = inject(ActivatedRoute);
  router = inject(Router);

  productId = this.route.snapshot.paramMap.get('id');
  productName = this.route.snapshot.paramMap.get('name');

  products = [
    { id: 101, name: 'Laptop' },
    { id: 102, name: 'Smartphone' },
    { id: 103, name: 'Monitor' },
    { id: 104, name: 'Keyboard' },
    { id: 105, name: 'Mouse' }
  ];

  product = this.products.find(
    p => p.id === Number(this.productId)
  );

  goBack() {
    this.router.navigate(['/products']);
  }

}
import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';          
export const routes: Routes = [
  { path: 'products', component: Products },
  { path: 'products/new', component: ProductForm },
  { path: 'products/:id', component: ProductDetails },
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: '**', redirectTo: '/products' }
];

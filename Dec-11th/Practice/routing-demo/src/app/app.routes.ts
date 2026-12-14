import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { EmployeeDetails } from './employee-details/employee-details';
import { About } from './about/about';
import { Notfound } from './notfound/notfound';
import { ProductList } from './product-list/product-list'; 
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employees', component: Employees },
    { path: 'employees/:id', component: EmployeeDetails },
    { path: 'about', component: About },

    //2parameters,1parameter,missing parameter--handling missing values

    { path: '', redirectTo: 'products', pathMatch: 'full' },
   { path: 'products', component: ProductList },
  { path: 'product-details/:id/:name', component: ProductDetails },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'product-details', component: ProductDetails },
    { path: 'products/:id', component: ProductDetails },
    { path: '**', component: Notfound }
];
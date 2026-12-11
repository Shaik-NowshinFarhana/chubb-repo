import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { EmployeeDetails } from './employee-details/employee-details';
import { About } from './about/about';
import { Notfound } from './notfound/notfound';
import { ProductList } from './product-list/product-list'; 

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employees', component: Employees },
    { path: 'employees/:id', component: EmployeeDetails },
    { path: 'about', component: About },
    { path: 'products', component: ProductList },
    { path: '**', component: Notfound }
];
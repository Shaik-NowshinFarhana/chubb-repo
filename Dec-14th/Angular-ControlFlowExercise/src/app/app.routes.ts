import { Routes } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
import { StudentGrades } from './student-grades/student-grades';
import { DayOfWeek } from './day-of-week/day-of-week';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products-list', component: ProductList },
  { path: 'products/:id', component: ProductDetails },
  {path:'student-grades', component: StudentGrades},
  {path:'day-of-week', component: DayOfWeek}
];

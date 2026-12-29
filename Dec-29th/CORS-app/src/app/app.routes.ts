import { Routes } from '@angular/router';
import{ Home } from './home/home';
import{Employees } from './employees/employees';
import{ContactUs} from './contact-us/contact-us';
import{NotFound} from './not-found/not-found';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employees', component: Employees },
  { path: 'contact-us', component: ContactUs },
  {path:'**', component: NotFound }
];

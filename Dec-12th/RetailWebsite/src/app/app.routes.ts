import { Routes } from '@angular/router';
import{Home} from './home/home';
import {Products} from './products/products';
import {ContactUs} from './contact-us/contact-us';
import{AboutUs} from './about-us/about-us';
import{SearchBox} from './search-box/search-box';

export const routes: Routes = [
    {path:'',redirectTo: 'home', pathMatch: 'full'},
    {path:'home',component: Home},
    {path:'products',component: Products},
    {path:'contact-us',component: ContactUs},
    {path:'about-us',component: AboutUs},
    {path:'search-box',component: SearchBox}
];

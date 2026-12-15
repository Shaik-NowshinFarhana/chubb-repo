import { Routes } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { BehaviorSubject } from 'rxjs';


export const routes: Routes = [
  { path: 'rxjs-demo', component: RxjsDemo },
  {path:'BehaviorSubject', component: BehaviorSubject}
];

import { Routes } from '@angular/router';
import {Downcounter} from './downcounter/downcounter';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
// import { OnDestroyDemo } from './on-destroy-demo/on-destroy-demo';
import { TemparatureMonitoring } from './temparature-monitoring/temparature-monitoring';
import { TaskOnOperations } from './task-on-operations/task-on-operations';
import { DelayTimer } from './delay-timer/delay-timer';
import { Multicasting } from './multicasting/multicasting';

export const routes: Routes = [
    { path: 'downcounter', component: Downcounter },
    { path: 'rxjs-demo', component: RxjsDemo },
    // { path: 'on-destroy-demo', component: OnDestroyDemo },
    { path: 'temparature-monitoring', component: TemparatureMonitoring },
    { path: 'delay-timer', component: DelayTimer },
    { path: 'task-on-operations', component: TaskOnOperations },
    { path: 'multicasting', component: Multicasting }
];

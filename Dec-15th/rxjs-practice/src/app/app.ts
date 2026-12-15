import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { DelayTimer } from './delay-timer/delay-timer';
import { Downcounter } from './downcounter/downcounter';
import { TaskOnOperations } from './task-on-operations/task-on-operations';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RxjsDemo, DelayTimer, Downcounter, TaskOnOperations],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
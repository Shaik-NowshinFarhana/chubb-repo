import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-rxjs-demo',
  imports: [CommonModule],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  console.log('Step 1: Creating Observable');

  let observable = new Observable<number>(subscriber => {

    console.log('Step 3: Observable started');
    
    subscriber.next(10);
    subscriber.next(20);
    subscriber.next(30);
    subscriber.next(40);

    subscriber.complete();

  });

  console.log('Step 2: Subscribing');

  observable.subscribe(value => {
    console.log('Received:', value);
  });

  console.log('Step 4: Finished');

}

}
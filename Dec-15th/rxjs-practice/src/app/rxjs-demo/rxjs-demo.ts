// /*
// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     // SetTimeout has TWO parameters, 
//     // first is the callback function and 
//     // second is the time in milliseconds 

//     setTimeout(() => {
//       subscriber.next(10);
//     }, 1000); 
//     setTimeout(() => {
//       subscriber.next(20);
//     }, 2000);

//     setTimeout(() => {
//       subscriber.next(30);
//     }, 3000);

//     setTimeout(() => {
//       subscriber.next(40);
//       subscriber.complete();
//     }, 4000);

//   });

//   observable.subscribe(value => {
//     console.log('Received:', value);
//   });

//   console.log('Subscription started');

// }

//   } */

// /*

// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(1500);
//     subscriber.next(1550);
//     subscriber.next(1480);

//     subscriber.error('Connection to server lost');

//   });

//   observable.subscribe({

//     next: price => {
//       console.log('Current stock price:', price);
//     },

//     error: err => {
//       console.log('Connection failed:', err);
//     },

//     complete: () => {
//       console.log('Market closed');
//     }

//   });

// }

// }*/


// import { Component } from '@angular/core';
// import { Observable, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   subscription?: Subscription;

//   startObservable() {

//     this.stopObservable();

//     let observable = new Observable<number>(subscriber => {

//       let timer = setInterval(() => {

//         let temperature = Math.floor(Math.random() * 15) + 20;

//         subscriber.next(temperature);

//       }, 1000);

//       return () => {
//         clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
//         console.log('Sensor stopped');
//       };

//     });

//     this.subscription = observable.subscribe({

//       next: temperature => {
//         console.log('Temperature:', temperature);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Completed');
//       }

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

// }

// /*Counter Implementation 

// import { Component, signal, OnDestroy } from '@angular/core';
// import { interval, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startCounter() {

//     this.subscription?.unsubscribe();

//     this.subscription = interval(1000).subscribe(value => {

//       this.counter.set(value + 1);

//       console.log('Counter:', this.counter());

//     });

//   }

//   stopCounter() {

//     this.subscription?.unsubscribe();

//     console.log('Subscription stopped');

//   }

//   resetCounter() {

//     this.stopCounter();

//     this.counter.set(0);

//   }

//   // Home (100 images)      Todays Deals   About Us   Contact Us

//   ngOnDestroy() { // Lifecycle hook called when the component is destroyed

//     // unload all the 100 images and free up memory
//     console.log('Component is being destroyed');

//     this.stopCounter();

//   }

// }*/

import { Component, OnDestroy, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  counter = signal(0);
  private subscription?: Subscription;

  startCounter() {
    this.stopCounter();

    this.subscription = interval(1000).subscribe({
      next: () => this.counter.update(value => value + 1)
    });
  }

  stopCounter() {
    this.subscription?.unsubscribe();
  }

  resetCounter() {
    this.stopCounter();
    this.counter.set(0);
  }

  ngOnDestroy() {
    this.stopCounter();
  }

}
// import { Component, signal, OnDestroy } from '@angular/core';
// import { of, from, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-on-destroy-demo',
//   imports: [],
//   templateUrl: './rxjs-destroy.html',
//   styleUrl: './on-destroy-demo.css'
// })
// export class OnDestroyDemo implements OnDestroy {

//   counter = signal(0);

//   subscription?: Subscription;

//   startObservable() {

//   let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

//   let observable = from(employees);

//   observable.subscribe({

//     next: value => console.log(value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.stopObservable();

//   }

// }
// import { Component } from '@angular/core';
// import { timer, Subscription } from 'rxjs';
// @Component({
//   imports: [],
//   selector: 'app-delay-timer',
//   styleUrl: './delay-timer.css',
//   templateUrl: './delay-timer.html',
// })
// export class DelayTimer {

//   subscription?: Subscription;

//   startObservable() {

//   console.log('Started');

//   timer(5000).subscribe({

//     next: value => console.log('Timer fired:', value),

//     complete: () => console.log('Completed')

//   });

// }

//   stopObservable() {
//     this.subscription?.unsubscribe();
//   }

// }

import { Component, OnDestroy } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-delay-timer',
  imports: [],
  templateUrl: './delay-timer.html',
  styleUrl: './delay-timer.css'
})
export class DelayTimer implements OnDestroy {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    console.log('Started');

    this.subscription = timer(3000, 1000).subscribe({

      next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

      error: err => console.log('Error:', err),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
import { Component } from '@angular/core';
import { interval, map, filter, take } from 'rxjs';


@Component({
  imports: [],
  selector: 'app-all-operations',
  styleUrl: './all-operations.css',
  templateUrl: './all-operations.html',
})
export class AllOperations {

  startObservable() {

    interval(1000).pipe(

      map(value => value * 10),

      filter(value => value > 20),

      take(5)

    ).subscribe({

      next: value => console.log(value),

    });

  }

}

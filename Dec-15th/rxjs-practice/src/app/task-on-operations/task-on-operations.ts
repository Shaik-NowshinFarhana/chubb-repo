import { Component, OnDestroy } from '@angular/core';
import { Subscription, filter, interval, map, of, take } from 'rxjs';

@Component({
  selector: 'app-task-on-operations',
  imports: [],
  templateUrl: './task-on-operations.html',
  styleUrl: './task-on-operations.css'
})
export class TaskOnOperations implements OnDestroy {

  private subscriptions = new Subscription();

  // 1. Use of() and map() to calculate the square of five numbers.
  squareFiveNumbers() {
    of(1, 2, 3, 4, 5).pipe(
      map(num => num * num)
    ).subscribe({
      next: square => console.log('Task 1 - Square:', square),
      complete: () => console.log('Task 1 completed')
    });
  }

  // 2. Use filter() to display only salaries greater than ₹50,000.
  filterSalaries() {
    const salaries = [35000, 50000, 52000, 75000, 48000, 90000];

    of(...salaries).pipe(
      filter(salary => salary > 50000)
    ).subscribe({
      next: salary => console.log('Task 2 - Salary > ₹50,000:', salary),
      complete: () => console.log('Task 2 completed')
    });
  }

  // 3. Use interval() and take() to generate ten numbers.
  generateTenNumbers() {
    const sub = interval(1000).pipe(
      take(10)
    ).subscribe({
      next: num => console.log('Task 3 - Number:', num),
      complete: () => console.log('Task 3 completed')
    });

    this.subscriptions.add(sub);
  }

  // 4. Generate multiples of 5 every second and automatically stop after ten emissions.
  generateMultiplesOfFive() {
    const sub = interval(1000).pipe(
      map(index => (index + 1) * 5),
      take(10)
    ).subscribe({
      next: multiple => console.log('Task 4 - Multiple of 5:', multiple),
      complete: () => console.log('Task 4 completed')
    });

    this.subscriptions.add(sub);
  }

  // 5. Generate numbers every second, filter out odd numbers, calculate their squares
  // and stop after five successful emissions.
  generateEvenSquares() {
    const sub = interval(1000).pipe(
      map(index => index + 1),
      filter(num => num % 2 === 0),
      map(evenNum => evenNum * evenNum),
      take(5)
    ).subscribe({
      next: square => console.log('Task 5 - Even square:', square),
      complete: () => console.log('Task 5 completed')
    });

    this.subscriptions.add(sub);
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

}
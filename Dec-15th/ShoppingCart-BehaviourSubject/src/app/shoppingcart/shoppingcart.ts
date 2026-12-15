import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-shoppingcart',
  imports: [],
  templateUrl: './shoppingcart.html',
  styleUrl: './shoppingcart.css'
})
export class Shoppingcart implements OnDestroy {

  cartCount$ = new BehaviorSubject<number>(0);

  sub1Value = signal<number | null>(null);
  sub2Value = signal<number | null>(null);

  sub1Active = signal<boolean>(false);
  sub2Active = signal<boolean>(false);

  logs = signal<string[]>([]);

  private sub1?: Subscription;
  private sub2?: Subscription;

  addProduct() {
    const nextCount = this.cartCount$.value + 1;
    this.cartCount$.next(nextCount);
  }

  removeProduct() {
    if (this.cartCount$.value > 0) {
      const nextCount = this.cartCount$.value - 1;
      this.cartCount$.next(nextCount);
    }
  }

  subscribe1() {
    this.sub1?.unsubscribe();
    this.sub1Active.set(true);

    this.sub1 = this.cartCount$.subscribe(count => {
      this.sub1Value.set(count);
      const entry = `Subscriber 1 received: ${count}`;
      console.log(entry);
      this.logs.update(prev => [...prev, entry]);
    });
  }

  subscribe2() {
    this.sub2?.unsubscribe();
    this.sub2Active.set(true);

    this.sub2 = this.cartCount$.subscribe(count => {
      this.sub2Value.set(count);
      const entry = `Subscriber 2 received: ${count}`;
      console.log(entry);
      this.logs.update(prev => [...prev, entry]);
    });
  }

  resetDemo() {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.sub1 = undefined;
    this.sub2 = undefined;

    this.sub1Active.set(false);
    this.sub2Active.set(false);
    this.sub1Value.set(null);
    this.sub2Value.set(null);
    this.logs.set([]);

    this.cartCount$.next(0);
  }

  ngOnDestroy() {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.cartCount$.complete();
  }

}
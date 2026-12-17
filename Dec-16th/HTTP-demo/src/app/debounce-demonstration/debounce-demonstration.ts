import { Component, inject, signal, OnDestroy } from '@angular/core';
import { Subject, Subscription, debounceTime, switchMap, catchError, of } from 'rxjs';
import { UserService, User } from '../user-service';

@Component({
  selector: 'app-debounce-demonstration',
  templateUrl: './debounce-demonstration.html',
  styleUrl: './debounce-demonstration.css',
})
export class DebounceDemonstration implements OnDestroy {
  private userService = inject(UserService);

  private searchSubject = new Subject<string>();
  private subscription: Subscription;

  user = signal<User | null>(null);

  constructor() {
    this.subscription = this.searchSubject
      .pipe(
        debounceTime(1000),
        switchMap((value) => {
          const trimmed = value.trim();
          console.log('Searching for:', trimmed);

          if (!trimmed) {
            return of(null);
          }

          const id = Number(trimmed);
          if (Number.isNaN(id)) {
            return of(null);
          }

          return this.userService.getUserById(id).pipe(
            catchError(() => of(null))
          );
        })
      )
      .subscribe((data) => {
        this.user.set(data);
        console.log('Received:', data);
      });
  }

  searchUser(value: string) {
    this.searchSubject.next(value);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
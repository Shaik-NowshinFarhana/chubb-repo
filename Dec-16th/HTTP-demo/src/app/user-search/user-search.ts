import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject, switchMap, Subscription, catchError, of
} from 'rxjs';

import { UserSearchService, User } from '../user-search';

@Component({
  selector: 'app-user-search',
  imports: [],
  templateUrl: './user-search.html',
  styleUrl: './user-search.css'
})
export class UserSearch implements OnDestroy {

  userSearchService = inject(UserSearchService);

  searchSubject = new Subject<number>();

  user = signal<User | null>(null);

  subscription: Subscription;

  constructor() {

    this.subscription = this.searchSubject.pipe(

      switchMap(id =>
        this.userSearchService.getUserById(id).pipe(
          catchError(() => of(null))
        )
      )

    ).subscribe(data => {

      this.user.set(data);

      console.log('Received:', data);

    });

  }

  searchUser(id: number) {

    console.log('Searching for:', id);

    this.user.set(null);

    this.searchSubject.next(id);

  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
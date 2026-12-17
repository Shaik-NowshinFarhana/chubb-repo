import { UserService, User } from '../user-service';
import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject, mergeMap, Subscription, catchError, EMPTY
} from 'rxjs';
@Component({
  imports: [],
  selector: 'app-mergemap',
  styleUrl: './mergemap.css',
  templateUrl: './mergemap.html',
})
export class Mergemap  implements OnDestroy {

  userService = inject(UserService);

  searchSubject = new Subject<number>();

  users = signal<User[]>([]);

  subscription: Subscription;

  constructor() {

    this.subscription = this.searchSubject.pipe(

      mergeMap(id =>
        this.userService.getUserById(id).pipe(
          catchError(err => {
            console.log('API Error:', err);
            return EMPTY;
          })
        )
      )

    ).subscribe(data => {

      this.users.update(oldUsers => [
        ...oldUsers,
        data 
      ]);

      console.log('Received:', data);

    });

  }

  searchUser(id: number) {

    console.log('Requesting User:', id);

    this.searchSubject.next(id);

  }

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}
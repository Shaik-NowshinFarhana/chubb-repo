import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Component({
  imports: [],
  selector: 'app-behaviour-subject',
  styleUrl: './behaviour-subject.css',
  templateUrl: './behaviour-subject.html',
})
export class BehaviourSubject {

  startObservable() {

    let subject = new BehaviorSubject<number>(0);

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.next(10);
    subject.next(20);

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(30);
    subject.next(40);

    subject.complete();

  }

}
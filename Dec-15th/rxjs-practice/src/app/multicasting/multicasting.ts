import { Component } from '@angular/core';
import { Subject } from 'rxjs/internal/Subject';

@Component({
  imports: [],
  selector: 'app-multicasting',
  styleUrl: './multicasting.css',
  templateUrl: './multicasting.html',
})
/*

export class Multicasting {

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(10);
    subject.next(20);
    subject.next(30);

    subject.complete();

  }

}  */

  export class Multicasting {

  startObservable() {

    let subject = new Subject<number>();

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

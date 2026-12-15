// scores.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Scores {
  private liveScore = new BehaviorSubject<number>(0);

  liveScore$ = this.liveScore.asObservable();

  addScore1() {
    const count = this.liveScore.getValue();
    this.liveScore.next(count + 1);
  }

  addScore4() {
    const count = this.liveScore.getValue();
    this.liveScore.next(count + 4);
  }

  addScore6() {
    const count = this.liveScore.getValue();
    this.liveScore.next(count + 6);
  }

  resetDemo() {
    this.liveScore.next(0);
  }
}
// score.ts
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Scores } from '../scores';

@Component({
  selector: 'app-score',
  imports: [AsyncPipe],
  templateUrl: './score.html',
  styleUrl: './score.css'
})
export class Score implements OnDestroy {
  private scores = inject(Scores);

  liveScore = this.scores.liveScore$;

  sub1Value = signal<number | null>(null);
  sub2Value = signal<number | null>(null);
  sub1Active = signal<boolean>(false);
  sub2Active = signal<boolean>(false);
  logs = signal<string[]>([]);

  private sub1?: Subscription;
  private sub2?: Subscription;

  addScore1() {
    this.scores.addScore1();
  }

  addScore4() {
    this.scores.addScore4();
  }

  addScore6() {
    this.scores.addScore6();
  }

  subscribe1() {
    this.sub1?.unsubscribe();
    this.sub1Active.set(true);

    this.sub1 = this.liveScore.subscribe(score => {
      this.sub1Value.set(score);
      const entry = `Subscriber 1 received: ${score}`;
      console.log(entry);
      this.logs.update(prev => [...prev, entry]);
    });
  }

  subscribe2() {
    this.sub2?.unsubscribe();
    this.sub2Active.set(true);

    this.sub2 = this.liveScore.subscribe(score => {
      this.sub2Value.set(score);
      const entry = `Subscriber 2 received: ${score}`;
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

    this.scores.resetDemo();
  }

  ngOnDestroy() {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
  }
}
import { Component, signal, computed, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-downcounter',
  imports: [],
  templateUrl: './downcounter.html',
  styleUrl: './downcounter.css',
})
export class Downcounter implements OnDestroy {
  private readonly initialSeconds = 10;

  counter = signal(this.initialSeconds);
  status = signal('Ready to start');
  isRunning = signal(false);

  // Formats remaining seconds as MM:SS (e.g., 10 -> "00:10")
  formattedTime = computed(() => {
    const total = Math.max(0, this.counter());
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  private subscription?: Subscription;

  startCounter() {
    this.subscription?.unsubscribe();

    // If already at 0, restart from initialSeconds
    if (this.counter() <= 0) {
      this.counter.set(this.initialSeconds);
    }

    this.isRunning.set(true);
    this.status.set('Timer running...');

    this.subscription = interval(1000).subscribe(() => {
      const nextValue = this.counter() - 1;

      if (nextValue <= 0) {
        this.counter.set(0);
        this.status.set("Time's up!");
        this.isRunning.set(false);
        this.subscription?.unsubscribe();
      } else {
        this.counter.set(nextValue);
      }
    });
  }

  stopCounter() {
    this.subscription?.unsubscribe();
    if (this.isRunning()) {
      this.isRunning.set(false);
      this.status.set('Timer stopped');
    }
  }

  resetCounter() {
    this.subscription?.unsubscribe();
    this.isRunning.set(false);
    this.counter.set(this.initialSeconds);
    this.status.set('Ready to start');
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
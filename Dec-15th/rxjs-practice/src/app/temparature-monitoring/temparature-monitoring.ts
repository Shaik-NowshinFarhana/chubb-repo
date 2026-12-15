import { Component, OnDestroy, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-temparature-monitoring',
  imports: [],
  templateUrl: './temparature-monitoring.html',
  styleUrl: './temparature-monitoring.css'
})
export class TemparatureMonitoring implements OnDestroy {

  temperature = signal<number | null>(null);
  private subscription?: Subscription;

  startObservable() {
    this.stopObservable();

    this.subscription = interval(2000).subscribe({
      next: () => {
        const reading = Number((22 + Math.random() * 6).toFixed(1));
        this.temperature.set(reading);
        console.log('Temperature reading (°C):', reading);
      }
    });
  }

  stopObservable() {
    this.subscription?.unsubscribe();
  }

  ngOnDestroy() {
    this.stopObservable();
  }

}
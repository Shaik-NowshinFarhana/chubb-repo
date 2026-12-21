import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature-controller',
  styleUrl: './temperature-controller.css',
  templateUrl: './temperature-controller.html',
})
export class TemperatureController {
  temperature = signal(24);

  increase() {
    if(this.temperature() <30) {
    this.temperature.update(temp => temp + 1);
    }
  }

  decrease() {
    if(this.temperature() >16) { 
    this.temperature.update(temp => temp - 1);
    }
  }
  reset(){
    this.temperature.set(24);
  }
}

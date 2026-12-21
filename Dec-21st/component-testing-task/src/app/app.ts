import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemperatureController } from './temperature-controller/temperature-controller'; 
@Component({
  imports: [RouterOutlet, TemperatureController],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('component-testing-task');
}

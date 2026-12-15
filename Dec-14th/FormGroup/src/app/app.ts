import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeWorkExperience } from './employee-work-experience/employee-work-experience';
@Component({
  imports: [RouterOutlet, EmployeeWorkExperience],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('FormGroup');
}

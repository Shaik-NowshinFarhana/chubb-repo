import { Component } from '@angular/core';
import { Employee } from './employee/employee';

@Component({
  imports: [Employee],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'Rahul Sharma';
  salary = 85000;
  department = 'IT';

  updateSalary(newSalary: number) {
    this.salary = newSalary;
  }
}

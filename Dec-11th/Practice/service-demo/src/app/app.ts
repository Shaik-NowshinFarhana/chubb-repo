import { Component, inject } from '@angular/core';
import { Employee } from './employee';
import { FormsModule } from '@angular/forms';
import { CalculatorComponent } from './calculator-component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CalculatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employeeService = inject(Employee); //new Employee(); // dependency injection

  employees = this.employeeService.getEmployees(); //Null Ref Exception

  CalculatorService= inject(CalculatorComponent); // Assuming you have a Calculator service

  a: number = 0;
  b: number = 0;
  result=this.CalculatorService.calculateSum(5, 3); // Example usage of the Calculator service's calculateSum method

}


// Employee employeeService -- Reference to the Employee class, but it is not initialized.
// Employee employeeService = new Employee(); You have tightly coupled -- This line is commented out, so the employeeService is not being instantiated, leading to a null reference exception when trying to call getEmployees() on it.
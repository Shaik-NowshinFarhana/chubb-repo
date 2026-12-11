import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // employeeId=101;
  // employeeName='John Doe';
  // employeeDepartment='HR';
  // employeeSalary=50000;
  // employeeJoiningDate='2023-01-01';
  // employeeEmail='john.doe@example.com';
  // employeePhone='123-456-7890';
  // employeeAddress='123 Main St, City, Country';
  // employeeStatus='Active';
  // employeeManager='Jane Smith';
  // employeeRole='Software Engineer';
  // employeeExperience=5;
  // employeeSkills=['JavaScript', 'Angular', 'TypeScript'];
  // employeeProjects=['Project A', 'Project B', 'Project C'];
  // employeeDepartmentId=1;


//  employee = {
//     employeeId: 101 // Replace with your actual initial data or type
//   };
//   isDisabled = true;
//   website = 'https://angular.dev'; 


// One way data binding-Event management for salary
/*
salary=85000;
increaseSalary() {
  this.salary += 5000;
}
decreaseSalary() {
  this.salary -= 5000;
}
  resetSalary() {
    this.salary = 85000;
  }*/

    // Two way data binding for display of data
    //one way data binding ---interpolation
    //two way data binding ---ngModel
    employeeId = 101;
    employeeName = 'Rahul Sharma';
    department = 'IT';
    designation = 'Software Architect';
    experience=18;
    salary = 85000;

    //after getting the data from the frontend,we can use it for further processing or sending it to the backend  
    updateEmployeeDetails() {
      // Logic to update employee details goes here
      console.log('Employee details updated successfully');
    }
}

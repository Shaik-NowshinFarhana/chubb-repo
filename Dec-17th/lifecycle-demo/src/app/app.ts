// import { Component, signal } from '@angular/core';
// import { Employee } from './employee/employee';
// import { Highlight } from './highlight';
// @Component({
//   selector: 'app-root',
//   imports: [Employee, Highlight],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   showEmployee = signal(false);

//   salary = signal(50000);

//   showComponent() {
//     this.showEmployee.set(true);
//   }



// Highlight directive component is commented out above
/*
import { Component, signal } from '@angular/core';
import { Highlight } from './highlight';

@Component({
  selector: 'app-root',
  imports: [Highlight],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  showEmployee = signal(false);

  salary = signal(50000);
  hideComponent() {
    this.showEmployee.set(false);
  }

  increaseSalary() {
    this.salary.update(value => value + 5000);
  }

}*/


///Component for FontSize directive
import { Component } from '@angular/core';
import { FontSizeDirective } from './font-size'; // adjust the path/class name if different

@Component({
  selector: 'app-root',
  imports: [FontSizeDirective], // <-- add it here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedSize = '24px'; // make sure this property exists in App
}

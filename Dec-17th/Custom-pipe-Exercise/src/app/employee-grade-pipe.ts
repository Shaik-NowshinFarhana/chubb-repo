import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeGrade',
})
export class EmployeeGradePipe implements PipeTransform {
  transform( marks:number): string {
   if(marks>=90 && marks<=100)
    {
      return 'Execellent';
    }
    else if(marks>=75 && marks<=89){return 'VeryGood';}
    else if(marks>=60 && marks<=74){return 'Good';}
    else if(marks>=40 && marks<=59){return 'Average';}
    else if(marks>=0 && marks<=39){return 'Poor';}
    return 'Invalid marks';
  }
}

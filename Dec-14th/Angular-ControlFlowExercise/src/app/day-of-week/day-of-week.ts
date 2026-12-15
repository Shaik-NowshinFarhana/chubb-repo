import { Component } from '@angular/core';

export interface Day{
  Day:Number;
}
@Component({
  imports: [],
  selector: 'app-day-of-week',
  styleUrl: './day-of-week.css',
  templateUrl: './day-of-week.html',
})
export class DayOfWeek {
  
    Days: number[] = [1, 2, 3, 4, 5, 6, 7];
    Day:number=1;
   setDay(selectedDay:number)
   {
    this.Day = selectedDay;
   }
}

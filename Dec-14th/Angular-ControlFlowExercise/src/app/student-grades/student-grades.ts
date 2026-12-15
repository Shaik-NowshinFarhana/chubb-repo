import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Student {
  name:string;
  marks:number;

}
@Component({
  imports: [CommonModule],
  selector: 'app-student-grades',
  styleUrl: './student-grades.css',
  templateUrl: './student-grades.html',
})

export class StudentGrades {
  students = [
{ name: 'Rahul', marks: 85 },
{ name: 'Priya', marks: 72 },
{ name: 'David', marks: 45 },
{ name: 'Sneha', marks: 30 },
{ name: 'Arjun', marks: 95 }
];
// creating a list of students with their grades
getGrade(marks: number): string {
  if (marks >= 90) return 'A+';
  if (marks >= 75 && marks<=89) return 'A';
  if (marks >= 60 && marks<=74 ) return 'B';
  if (marks >= 35 && marks<=59) return 'C';
  return 'Fail';
}
}

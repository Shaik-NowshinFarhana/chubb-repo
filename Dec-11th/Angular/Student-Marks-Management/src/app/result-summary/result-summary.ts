import { Component, input } from '@angular/core';

@Component({
  selector: 'app-result-summary',
  imports: [],
  templateUrl: './result-summary.html',
  styleUrl: './result-summary.css',
})
export class ResultSummary {
  studentName = input.required<string>();
  totalMarks = input.required<number>();
  maxMarks = input<number>(300);
  percentage = input.required<number>();
  result = input.required<'PASS' | 'FAIL'>();
}
import { Component, computed, signal } from '@angular/core';
import { ResultSummary } from './result-summary/result-summary';
import { SubjectMarks, UpdateMarks } from './update-marks/update-marks';

const INITIAL_MARKS: SubjectMarks = {
  math: 75,
  science: 80,
  english: 85,
};

@Component({
  selector: 'app-root',
  imports: [ResultSummary, UpdateMarks],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  studentName = signal('Arjun Kumar');
  readonly defaultMarks: SubjectMarks = { ...INITIAL_MARKS };
  marks = signal<SubjectMarks>({ ...INITIAL_MARKS });
  readonly maxMarks = 300;

  totalMarks = computed(
    () => this.marks().math + this.marks().science + this.marks().english
  );

  percentage = computed(() => (this.totalMarks() / this.maxMarks) * 100);

  result = computed<'PASS' | 'FAIL'>(() =>
    this.percentage() >= 40 ? 'PASS' : 'FAIL'
  );

  handleMarksChange(updatedMarks: SubjectMarks) {
    this.marks.set(updatedMarks);
  }

  handleResetMarks(resetValues: SubjectMarks) {
    this.marks.set({ ...resetValues });
  }
}
import { Component, input, output } from '@angular/core';

export interface SubjectMarks {
  math: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-update-marks',
  imports: [],
  templateUrl: './update-marks.html',
  styleUrl: './update-marks.css',
})
export class UpdateMarks {
  marks = input.required<SubjectMarks>();
  defaultMarks = input.required<SubjectMarks>();

  marksChange = output<SubjectMarks>();
  resetMarks = output<SubjectMarks>();

  adjustMark(subject: keyof SubjectMarks, delta: number) {
    const current = this.marks();
    const updatedValue = Math.min(100, Math.max(0, current[subject] + delta));

    this.marksChange.emit({
      ...current,
      [subject]: updatedValue,
    });
  }

  onReset() {
    this.resetMarks.emit({ ...this.defaultMarks() });
  }
}
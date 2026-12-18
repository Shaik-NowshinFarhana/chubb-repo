import { Component, inject } from '@angular/core';
import { CourseService } from '../course';

@Component({
  selector: 'app-course-progress',
  templateUrl: './course-progress.html'
})
export class CourseProgress {
  readonly courses = inject(CourseService).getAll();
}
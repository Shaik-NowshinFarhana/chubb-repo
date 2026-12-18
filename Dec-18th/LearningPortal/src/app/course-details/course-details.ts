import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService } from '../course';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink],
  templateUrl: './course-details.html'
})
export class CourseDetails {
  private readonly courseService = inject(CourseService);

  // Bound from :id via withComponentInputBinding()
  readonly id = input<string>('');

  readonly course = computed(() => {
    const numericId = Number(this.id());
    return Number.isFinite(numericId) ? this.courseService.getById(numericId) : undefined;
  });
}
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CourseService } from '../course';

@Component({
  selector: 'app-courses',
  imports: [RouterLink],
  templateUrl: './courses.html',
  styles: `.filters { display: flex; gap: 10px; margin-bottom: 8px; }`,
})
export class CoursesList {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);

  readonly selectedCategory = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('category') ?? '')),
    { initialValue: '' }
  );

  readonly filteredCourses = computed(() => {
    const category = this.selectedCategory();
    const all = this.courseService.getAll();
    return category ? all.filter((course) => course.category === category) : all;
  });
}
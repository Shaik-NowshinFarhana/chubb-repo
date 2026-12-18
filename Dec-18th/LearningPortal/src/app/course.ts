// src/app/core/course.service.ts
import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  title: string;
  category: 'Development' | 'Cloud' | 'Database';
  duration: string;
  fee: string;
  progress: number;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly courses: Course[] = [
    { id: 101, title: 'Angular Fundamentals', category: 'Development', duration: '18 hours', fee: '₹4,500', progress: 70 },
    { id: 102, title: 'Azure Fundamentals', category: 'Cloud', duration: '14 hours', fee: '₹4,000', progress: 20 },
    { id: 103, title: 'Python Programming', category: 'Development', duration: '20 hours', fee: '₹3,500', progress: 85 },
    { id: 104, title: 'AWS Fundamentals', category: 'Cloud', duration: '16 hours', fee: '₹4,200', progress: 40 },
    { id: 105, title: 'SQL Fundamentals', category: 'Database', duration: '12 hours', fee: '₹3,000', progress: 50 },
    { id: 106, title: 'MongoDB', category: 'Database', duration: '10 hours', fee: '₹3,200', progress: 10 },
  ];

  getAll(): Course[] {
    return this.courses;
  }

  getById(id: number): Course | undefined {
    return this.courses.find((c) => c.id === id);
  }
}
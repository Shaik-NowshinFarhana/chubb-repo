// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { Home } from './home/home';
import { CoursesList } from './courses/courses';
import { CourseDetails } from './course-details/course-details';
import { Login } from './login/login';
import { DashboardShell } from './dashboard-shell/dashboard-shell';
import { Profile } from './profile/profile';
import { CourseProgress } from './course-progress/course-progress';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'courses', component: CoursesList },
  { path: 'courses/:id', component: CourseDetails },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: DashboardShell,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'courses', component: CourseProgress },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
// src/app/profile/profile.ts
import { Component, inject } from '@angular/core';
import { Auth} from '../auth';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
})
export class Profile {
  readonly user = inject(Auth).currentUser;
}
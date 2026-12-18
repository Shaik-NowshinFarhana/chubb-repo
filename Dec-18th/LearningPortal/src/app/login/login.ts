import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth} from '../auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  signIn(): void {
    this.auth.login();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
    const safeUrl = returnUrl.startsWith('/') ? returnUrl : '/dashboard';
    this.router.navigateByUrl(safeUrl);
  }
}
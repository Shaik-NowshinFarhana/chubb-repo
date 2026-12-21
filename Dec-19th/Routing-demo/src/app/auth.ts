// import { Injectable, signal } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Auth {

//   isLoggedIn = signal(false);

//   login(username: string, password: string): boolean {

//     if (username === 'admin' && password === '1234') {

//       this.isLoggedIn.set(true);

//       return true;
//     }

//     return false;
//   }

//   logout() {
//     this.isLoggedIn.set(false);
//   }

// }


// Authentication

// import { Injectable, inject, signal, computed } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { tap, throwError } from 'rxjs';

// interface LoginResponse {
//   accessToken: string;
//   username: string;
//   firstName: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class Auth {

//   http = inject(HttpClient);

//   token = signal(localStorage.getItem('accessToken') ?? '');
//   role = signal(localStorage.getItem('role') ?? '');
//   isLoggedIn = computed(() => this.token() !== '');

//   login(username: string, password: string) {

//     return this.http.post<LoginResponse>(
//       'https://dummyjson.com/auth/login',
//       { username, password }
//     ).pipe(

//       tap(response => {

//         localStorage.setItem('accessToken', response.accessToken);
//         localStorage.setItem('role', response.username === 'admin' ? 'admin' : 'user');

//         this.token.set(response.accessToken);
//         this.role.set(response.username === 'admin' ? 'admin' : 'user');

//       })

//     );

//   }

//   logout() {

//     localStorage.removeItem('accessToken');
//     localStorage.removeItem('role');

//     this.token.set('');
//     this.role.set('');

//   }

// }

// export const errorInterceptor: HttpInterceptorFn = (req, next) => {

//   const auth = inject(Auth);
//   const router = inject(Router);

//   return next(req).pipe(

//     catchError(error => {

//       if (error.status === 401 &&
//           req.url === 'https://dummyjson.com/auth/me') {

//         console.log('Authentication failed');

//         auth.logout();

//         router.navigate(['/login']);

//       }

//       return throwError(() => error);

//     })

//   );

// };



import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, catchError, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');

  role = signal(localStorage.getItem('role') ?? '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {

        localStorage.setItem('accessToken', response.accessToken);

        this.token.set(response.accessToken);

      }),

      switchMap(() =>

        this.http.get<UserProfile>(
          'https://dummyjson.com/auth/me'
        )

      ),

      tap(user => {

        this.role.set(user.role);

        localStorage.setItem('role', user.role);

      }),

      catchError(error => {

        this.logout();

        return throwError(() => error);

      })

    );

  }

  logout() {

    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');

    this.token.set('');
    this.role.set('');

  }

}
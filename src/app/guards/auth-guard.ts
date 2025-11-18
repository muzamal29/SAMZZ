import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {
    console.log('AuthGuard initialized');
  }

  canActivate(): boolean {
    const user = this.authService.getUser();
    const token = localStorage.getItem('token');

    if (user && token) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}

import { Injectable } from '@angular/core';
import { CanLoad, Route, UrlSegment, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadGuard implements CanLoad {
  constructor(private router: Router) {}

  canLoad(
    route: Route,
    segments: UrlSegment[]
  ): boolean | Observable<boolean> | Promise<boolean> {
    const isAllowed = true; // your logic here
    if (!isAllowed) {
      alert('You are not authorized!');
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }
}

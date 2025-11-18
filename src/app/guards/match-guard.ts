import { Injectable } from '@angular/core';
import { CanMatch, Route, UrlSegment, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MatchGuard implements CanMatch {

  constructor(private router: Router) {}

  canMatch(
    route: Route,
    segments: UrlSegment[]
  ): boolean | Observable<boolean> | Promise<boolean> {
    const isAllowed = true; 
    if (!isAllowed) {
      alert('⚠️ You are not allowed to match this route.');
      this.router.navigate(['/forbidden']);
      return false;
    }
    return true;
  }
}

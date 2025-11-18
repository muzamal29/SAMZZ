import { TestBed } from '@angular/core/testing';
import { Router, Route, UrlSegment } from '@angular/router';
import { MatchGuard } from './match-guard';

describe('MatchGuard', () => {
  let guard: MatchGuard;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    // Create a spy for Router
    const spy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        MatchGuard,
        { provide: Router, useValue: spy }
      ]
    });

    guard = TestBed.inject(MatchGuard);
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should return true when allowed', () => {
    const route = {} as Route;
    const segments = [] as UrlSegment[];

    const result = guard.canMatch(route, segments);
    expect(result).toBeTrue();
  });

  it('should navigate to /forbidden when not allowed', () => {
    // temporarily modify logic to simulate not allowed
    spyOnProperty(guard, 'canMatch', 'get').and.returnValue(() => false);

    const route = {} as Route;
    const segments = [] as UrlSegment[];

    const result = guard.canMatch(route, segments);
    if (typeof result === 'boolean') {
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/forbidden']);
    }
  });
});

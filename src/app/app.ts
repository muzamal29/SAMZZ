import { CommonModule } from '@angular/common';
import { Component, signal, OnInit, Renderer2 } from '@angular/core';
import { RouterModule, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { Header } from './header/header';
import { SidebarComponent } from './sidebar/sidebar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule, Header, SidebarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  protected readonly title = signal('ser-json');
  showNavbar = false;

  constructor(private router: Router, private renderer: Renderer2) {}

  ngOnInit(): void {
    this.updateLayout(this.router.url);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateLayout(event.urlAfterRedirects);
      }
    });
  }

  private updateLayout(url: string): void {
    this.showNavbar = this.shouldShowNavbar(url);

    // hide window scrollbar on dashboard
    if (url.includes('/crud/dashboard')) {
      this.renderer.addClass(document.body, 'hide-scrollbar');
    } else {
      this.renderer.removeClass(document.body, 'hide-scrollbar');
    }
  }

  private shouldShowNavbar(url: string): boolean {
    // hide only on login, register, forgot-password
    return !['/login', '/register', '/forgot-password'].includes(url);
  }
}

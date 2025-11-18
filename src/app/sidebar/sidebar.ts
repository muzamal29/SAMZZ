import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  collapsed = false;

  toggle() {
    this.collapsed = !this.collapsed;
    this.toggleSidebar.emit();
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}

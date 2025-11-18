import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule, MenubarModule, ButtonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
   items = [
    {
      label: 'Student Dashboard',
      icon: 'pi pi-users',
      routerLink: '/dashboard'
    },
    {
      label: 'User Detail',
      icon: 'pi pi-user',
      routerLink: '/user-detail'
    }
  ];

  onLogout() {
    // You can clear auth tokens or navigate to login here
    console.log('User logged out');
  }

}

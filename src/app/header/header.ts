import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,  MenubarModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  constructor(private router: Router) {}
  visible: boolean = false;
    toggleSidebar() {
    this.visible = !this.visible;
  }
 logout() {
    this.router.navigate(['/login']);
  }
    


}

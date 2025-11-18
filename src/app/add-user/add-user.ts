import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../user.service';

interface User {
  name: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, DialogModule],
  templateUrl: './add-user.html',
  styleUrls: ['./add-user.css'],
})
export class AddUser {
  @Input() visible = false;
  @Output() userAdded = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  newUser: User = { name: '', email: '', password: '' };

  constructor(private userService: UserService, private toastr: ToastrService) {}

  addUser(): void {
    const { name, email, password } = this.newUser;

    // Basic validation
    if (!name || !email || !password) {
      this.toastr.warning('⚠️ Please fill in all fields');
      return;
    }

    this.userService.addUser(this.newUser).subscribe({
      next: () => {
        this.toastr.success('✅ User added successfully');
        this.userAdded.emit(); // Notify parent to refresh user list
        this.closeDialog();
      },
      error: (err) => {
        console.error('Error adding user:', err);
        this.toastr.error('❌ Failed to add user. Please try again.');
      },
    });
  }

  onCancel(): void {
    this.toastr.info('Action cancelled');
    this.closeDialog();
  }

  private closeDialog(): void {
    this.resetForm();
    this.visible = false;
    this.close.emit();
  }

  private resetForm(): void {
    this.newUser = { name: '', email: '', password: '' };
  }
}

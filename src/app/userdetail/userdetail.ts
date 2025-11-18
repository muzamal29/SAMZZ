import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { ToastrService } from 'ngx-toastr';
import { ConfirmationService } from 'primeng/api';
import { PaginatorModule } from 'primeng/paginator';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { AddUser } from '../add-user/add-user';
import { TitleCasePipe } from '../title-case-pipe';

@Component({
  selector: 'app-userdetail',
  standalone: true,
  templateUrl: './userdetail.html',
  styleUrls: ['./userdetail.css'],
  providers: [ConfirmationService],
  imports: [
    CommonModule,
    PaginatorModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TooltipModule,
    ConfirmDialogModule,
    CardModule,
    FormsModule,
    AddUser,
    TitleCasePipe,
  ],
})
export class Userdetail implements OnInit {
  users: any[] = [];
  currentPage = 1;
  rowsPerPage = 5;
  totalRecords = 0;
  pageTotal = 0;
  paginatedUsers: any[] = []; // ✅ Added this to match HTML

  displayEditDialog = false;
  displayAddDialog = false;
  selectedUser: any = { _id: '', name: '', email: '' };

  constructor(
    private userService: UserService,
    private toastr: ToastrService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  /** ✅ Load users from backend (supports pagination) */
  loadUsers(page: number = 1) {
    this.userService.getAllUsers(page, this.rowsPerPage).subscribe({
      next: (res: any) => {
        const data = res.data || res; // handle both API styles
        this.users = data.users || [];
        this.totalRecords = data.total || this.users.length;
        this.currentPage = data.page || 1;
        this.pageTotal = this.users.length;
        this.paginatedUsers = this.users; // ✅ Keep HTML data consistent
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.toastr.error('Failed to load users');
      },
    });
  }

  /** ✅ Handle page change from paginator */
  onPageChange(event: any) {
    const newPage = event.page + 1;
    this.rowsPerPage = event.rows;
    this.loadUsers(newPage);
  }

  /** ✅ Open Add User dialog */
  openAddUserDialog() {
    this.displayAddDialog = true;
  }

  /** ✅ Refresh users after new user is added */
  onUserAdded() {
    this.displayAddDialog = false;
    this.loadUsers(this.currentPage);
  }

  /** ✅ Edit user dialog open */
  onEditUser(user: any) {
    this.selectedUser = { ...user };
    this.displayEditDialog = true;
  }

  /** ✅ Save edited user */
  saveUserChanges() {
    if (!this.selectedUser._id) {
      this.toastr.warning('User ID is missing');
      return;
    }

    this.userService.updateUser(this.selectedUser._id, this.selectedUser).subscribe({
      next: () => {
        this.toastr.success('User updated successfully');
        this.displayEditDialog = false;
        this.loadUsers(this.currentPage);
      },
      error: (err) => {
        console.error('Error updating user:', err);
        this.toastr.error('Failed to update user');
      },
    });
  }

  /** ✅ Delete user with confirmation */
  onDeleteUser(user: any) {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete "${user.name}"?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'p-button-text',
      accept: () => {
        this.userService.deleteUser(user._id).subscribe({
          next: () => {
            this.toastr.success('User deleted successfully');
            this.loadUsers(this.currentPage);
          },
          error: (err) => {
            console.error('Error deleting user:', err);
            this.toastr.error('Failed to delete user');
          },
        });
      },
    });
  }
}

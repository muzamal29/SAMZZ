import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { PaginatorModule } from 'primeng/paginator';
import { TooltipModule } from 'primeng/tooltip';
import { ToastrService } from 'ngx-toastr';
import { StudentService } from '../services/student.service';
import { Add } from '../add/add';
import { Edit } from '../edit/edit';
import { Report } from '../report/report';
import { TitleCasePipe } from '../title-case-pipe';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    DialogModule,
    PaginatorModule,
    TooltipModule,
    ConfirmDialogModule,
    ToastModule,
    Add,
    Edit,
    Report,
    DatePipe,
    TitleCasePipe,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  empData: any[] = [];
  paginatedData: any[] = [];
  currentPage = 1;
  rowsPerPage = 5;

  displayAddDialog = false;
  displayEditDialog = false;
  reportVisible = false;

  selectedStudent: any = null;
  selectedReportStudent: any = null;

  totalRecords = 0;
  pageTotal = 0;

  constructor(
    private studentService: StudentService,
    private toastr: ToastrService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadStudents();
  }

 loadStudents(page: number = 1) {
  this.studentService.getStudents(page, this.rowsPerPage).subscribe({
    next: (res: any) => {
      this.empData = res.data.students || [];
      this.totalRecords = res.data.total;
      this.currentPage = res.data.page;
      this.pageTotal = this.empData.length;
    },
    error: (err) => {
      console.error('Error fetching students', err);
      this.toastr.error('Failed to fetch students');
    },
  });
}

onPageChange(event: any) {
  const newPage = event.page + 1;
  this.rowsPerPage = event.rows;
  this.loadStudents(newPage); 
}


  updatePagination() {
    const start = (this.currentPage - 1) * this.rowsPerPage;
    const end = start + this.rowsPerPage;
    this.paginatedData = this.empData.slice(start, end);
    this.pageTotal = this.paginatedData.length;
  }

  

  openAddDialog() {
    this.displayAddDialog = true;
  }

  handleSave(student: any) {
    this.studentService.addStudent(student).subscribe({
      next: () => {
        this.displayAddDialog = false;
        this.toastr.success('Student added successfully');
        this.loadStudents();
      },
      error: (err) => {
        console.error('Error saving student', err);
        this.toastr.error('Failed to save student');
      },
    });
  }

  openEditDialog(student: any) {
    this.selectedStudent = { ...student };
    this.displayEditDialog = true;
  }

  handleUpdate(updatedStudent: any) {
    const studentId = updatedStudent._id || updatedStudent.id;
    if (!studentId) {
      this.toastr.error('Missing student ID for update');
      return;
    }

    this.studentService.updateStudent(studentId, updatedStudent).subscribe({
      next: () => {
        this.displayEditDialog = false;
        this.toastr.success('Student updated successfully');
        this.loadStudents();
      },
      error: (err) => {
        console.error('Error updating student', err);
        this.toastr.error('Failed to update student');
      },
    });
  }

  delete(id: string) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this student?',
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes, Delete',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'p-button-text',

      accept: () => {
        this.studentService.deleteStudent(id).subscribe({
          next: () => {
            this.toastr.success('Student deleted successfully');
            this.loadStudents();
          },
          error: (err) => {
            console.error('Error deleting student', err);
            this.toastr.error('Failed to delete student');
          },
        });
      },

      reject: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Cancelled',
          detail: 'Deletion was cancelled',
        });
      },
    });
  }

  openReport(student: any) {
    this.selectedReportStudent = student;
    this.reportVisible = true;
  }
formatSubjects(subjects: string[] | string): string {
  if (!subjects) return '—';
  if (typeof subjects === 'string') {
    try {
      subjects = JSON.parse(subjects);
    } catch {
      return subjects as string;
    }
  }
  return Array.isArray(subjects) ? subjects.join(', ') : subjects;
}


}

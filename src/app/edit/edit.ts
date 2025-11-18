import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    RadioButtonModule,
    CheckboxModule,
    ButtonModule,
    TextareaModule
  ],
  templateUrl: './edit.html',
  styleUrls: ['./edit.css'] 
})
export class Edit implements OnInit, OnChanges {
  @Input() student: any = {
    firstname: '',
    lastname: '',
    dob: '',
    gender: '',
    subjects: [],
    comments: ''
  };

  @Output() saveStudent = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  ngOnInit(): void {
    this.ensureStudent();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.ensureStudent();
  }

  ensureStudent() {
    if (!this.student) {
      this.student = {
        firstname: '',
        lastname: '',
        dob: '',
        gender: '',
        subjects: [],
        comments: ''
      };
    }
  }

 putData() {
  if (!this.student || !this.student._id) {
    console.error('❌ No student ID provided for update');
    return;
  }
  this.saveStudent.emit(this.student);
}

}

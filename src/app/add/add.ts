import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    RadioButtonModule,
    CheckboxModule,
    ButtonModule,
    TextareaModule,
    FileUploadModule
  ],
  templateUrl: './add.html',
  styleUrls: ['./add.css']
})
export class Add  {  
  firstname = '';
  lastname = '';
  gender = '';
  dob: string = '';
  comments = '';
  selectedSubjects: string[] = [];
  photo: File | null = null;

  formChanged = false; 

  @Output() saveStudent = new EventEmitter<FormData>();
  @Output() cancel = new EventEmitter<void>();

  onChange() {
    this.formChanged = true;
  }

  onFileSelect(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.photo = file;
      this.formChanged = true;
    }
  }

  onSave() {
    const formData = new FormData();
    formData.append('firstname', this.firstname.trim());
    formData.append('lastname', this.lastname.trim());
    formData.append('gender', this.gender);
    formData.append('dob', this.dob);
    formData.append('comments', this.comments.trim());
    formData.append('subjects', JSON.stringify(this.selectedSubjects));

    if (this.photo) {
      formData.append('photo', this.photo);
    }

    this.saveStudent.emit(formData);
    this.formChanged = false; 
    this.firstname = '';
    this.lastname = '';
    this.gender = '';
    this.dob = '';
    this.comments = '';
    this.selectedSubjects = [];
    this.photo = null;
  }

  onCancel() {
    this.cancel.emit();
  }


}

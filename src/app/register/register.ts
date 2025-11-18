import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../auth.service';

// PrimeNG UI imports
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  
})
export class Register {
  registerForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|pk|org|net|edu)$/
          ),
        ],
      ],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

 
  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      this.toastr.warning('Please fill all fields correctly', 'Warning');
      return;
    }

    const { name, email, password } = this.registerForm.value;

    this.authService.register({ name, email, password }).subscribe({
      next: (res) => {
        console.log('Backend Response:', res);

        this.successMessage = 'Registration successful!';
        this.errorMessage = '';
        this.toastr.success('Registered successfully!', 'Success');

        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err.error?.message || 'Registration failed!';
        this.toastr.error(this.errorMessage, 'Error');
      },
    });
  }
}

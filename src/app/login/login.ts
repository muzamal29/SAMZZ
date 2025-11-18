import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  Validators,
  FormBuilder,
  FormsModule,
} from '@angular/forms';
import { AuthService } from '../auth.service';
import { ToastrService } from 'ngx-toastr';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    ButtonModule,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  loginForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.loginForm = this.fb.group({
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
      remember: [false],
    });

    // pre-fill remembered email if exists
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      this.loginForm.patchValue({ email: rememberedEmail, remember: true });
    }
  }

  login() {
  this.submitted = true;

  if (this.loginForm.invalid) {
    this.toastr.warning('Please enter valid email and password!', 'Warning');
    return;
  }

  const { email, password, remember } = this.loginForm.value;

  this.authService.login({ email, password }).subscribe({
    next: (res) => {
      const data = res?.data;

      if (!data) {
        this.toastr.error('Invalid response from server', 'Error');
        return;
      }

      const user = data.user;
      const accessToken = data.accessToken;  // ← use accessToken
      const refreshToken = data.refreshToken;
      const message = res?.message || 'Login successful';

      if (user && accessToken) {
        // Store tokens and user
        localStorage.setItem('token', accessToken);
        if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));

        // Remember email if checkbox checked
        if (remember) {
          localStorage.setItem('rememberedEmail', email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }

        // Update AuthService BehaviorSubject
        this.authService['userSubject'].next(user);

        this.toastr.success(message, 'Success');
        this.router.navigate(['/crud/dashboard']);
      } else {
        this.toastr.error('Invalid email or password', 'Error');
      }
    },
    error: (err) => {
      console.error('Login Error:', err);
      this.toastr.error(
        err?.error?.message || 'Something went wrong. Try again later.',
        'Error'
      );
    },
  });
}


  // Form getters
  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
  get remember() {
    return this.loginForm.get('remember');
  }
}

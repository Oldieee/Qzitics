// src/app/components/login/login.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, RegisterRequest, AuthResponse } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  form: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    // PAS: adăugăm și câmpul "email" în form group
    this.form = this.fb.group({
      username: ['', Validators.required],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  submit(): void {
    this.errorMessage = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Construim payload cu { username, email, password }
    const payload: RegisterRequest = {
      username: this.form.value.username,
      email:    this.form.value.username + '@example.com',
      password: this.form.value.password
    };

    this.auth.login(payload).subscribe({
      next: (res: AuthResponse) => {
        this.auth.saveToken(res.token);
        this.router.navigate(['/polls']);
      },
      error: (err) => {
        console.error('LOGIN FAILED:', err);
        if (err.status === 401) {
          this.errorMessage = 'Username, email sau parola incorecte.';
        } else {
          this.errorMessage = 'A apărut o eroare. Încearcă din nou.';
        }
      }
    });
  }
}

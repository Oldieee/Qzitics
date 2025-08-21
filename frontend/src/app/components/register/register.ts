// src/app/components/register/register.ts
import { Component }               from '@angular/core';
import { CommonModule }            from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router }                  from '@angular/router';
import { AuthResponse, AuthService,RegisterRequest }             from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {
 
form!: FormGroup; // TypeScript type for form
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
     this.form = this.fb.group({
    username: ['', Validators.required],
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
    
  }

  submit() {
if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
const payload = this.form.value as RegisterRequest;


   // register.ts
this.auth.register(payload).subscribe({
  next: (res:AuthResponse) => {
    console.log('REGISTER SUCCESS, am primit token:', res.token);
        this.auth.saveToken(res.token);
        // Spre exemplu: navighează direct la /polls după ce ai salvat tokenul
        this.router.navigate(['/polls']);

    // Immediately call login(...) with the same payload
    this.auth.login(payload).subscribe({
      next: (res: { token: string }) => {
        // Now res.token exists, because login() returns { token: "…" }
        this.auth.saveToken(res.token);
        console.log('AUTO‐LOGIN SUCCESS, navigating to /polls', res);
        this.router.navigate(['/polls']);
      },
      error: (loginErr) => {
        console.error('AUTO‐LOGIN FAILED:', loginErr);
        // Fallback: navigate to /login so user can manually log in
        this.router.navigate(['/login']);
      }
    });
  },
  error: (regErr) => {
    console.error('REGISTER FAILED:', regErr);
    // Show an error message to the user
  }
});

  }
}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.authService.register(this.form.value).subscribe({
      next: (res) => {
        if (res.payload == true) {
          this.authService
            .login({ email: this.form.value.email, password: this.form.value.password })
            .subscribe({
              next: (loginRes) => {
                console.log('Login success', loginRes);

                localStorage.setItem('user', JSON.stringify(loginRes.payload));
                localStorage.setItem('isLoggedIn', 'true');

                this.router.navigate(['/dashboard']);
              },

              error: (err) => {
                console.error('Login failed', err);
                alert('Login failed after registration');
                this.router.navigate(['/']);
              },
            });
        }
      },
      error: (err) => {
        console.error('Registration failed', err);
        alert('Registration failed');
      },
    });
    console.log(this.form.value);
  }
}

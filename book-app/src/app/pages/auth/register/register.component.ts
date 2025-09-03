import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [ReactiveFormsModule, CommonModule, RouterLink]
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      profileImageUrl: [''] // optional
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const userData = {
      username: this.registerForm.value.username,
      password: this.registerForm.value.password,
      profileImageUrl: this.registerForm.value.profileImageUrl || "string1"
    };

    console.log("📤 Sending Register Request:", JSON.stringify(userData, null, 2));

    this.loading = true;

    this.authService.register(userData).subscribe({
      next: (res) => {
        console.log("✅ Register Success:", res);
        this.successMessage = res;
        this.errorMessage = null;
        this.loading = false;

        // Auto redirect to login
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        console.error("❌ Register Error:", err);
        this.errorMessage = err.error || "Registration failed. Please check your input.";
        this.successMessage = null;
        this.loading = false;
      }
    });
  }
}

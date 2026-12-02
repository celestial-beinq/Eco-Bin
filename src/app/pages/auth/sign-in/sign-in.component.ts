import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../shared/auth';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  private router = inject(Router);
  private auth = inject(AuthService);

  showPassword = signal<boolean>(false);
  rememberMe = signal<boolean>(true);
  isSubmitting = signal<boolean>(false);
  submitSuccess = signal<boolean>(false);
  errorMessage = signal<string>(
    inject(ActivatedRoute).snapshot.queryParamMap.has('unavailable')
      ? 'The dashboard could not be loaded. Please sign in again.'
      : ''
  );

  formData = {
    identifier: '',
    password: ''
  };

  togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  // No social provider is connected yet, so say so instead of failing silently
  socialSignIn(provider: string): void {
    this.errorMessage.set(`${provider} sign-in isn't available yet. Use your email or phone number instead.`);
  }

  async onSubmit(): Promise<void> {
    this.errorMessage.set('');
    if (!this.formData.identifier.trim()) {
      this.errorMessage.set('Please enter your email or phone number.');
      return;
    }
    if (!this.formData.password) {
      this.errorMessage.set('Please enter your password.');
      return;
    }

    this.isSubmitting.set(true);

    const result = await this.auth.signIn(
      this.formData.identifier,
      this.formData.password,
      this.rememberMe()
    );
    this.isSubmitting.set(false);

    if (typeof result === 'string') {
      this.errorMessage.set(
        result === 'invalid'
          ? 'Those sign-in details don’t match. Check them and try again.'
          : result === 'limited'
            ? 'Too many attempts. Please wait 15 minutes and try again.'
            : 'Sign-in is unavailable right now. Please try again later.'
      );
      return;
    }

    this.submitSuccess.set(true);
    // Show the success message briefly, then go to the right page
    const page = result.role === 'admin' ? '/admin' : '/account';
    setTimeout(() => this.router.navigate([page]), 800);
  }
}

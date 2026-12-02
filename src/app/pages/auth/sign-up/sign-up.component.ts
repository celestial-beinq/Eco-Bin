import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

export type UserRole = 'resident' | 'business';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [TitleCasePipe, RouterModule, FormsModule],
  templateUrl: './sign-up.component.html',
  // Shares the sign-in design; this page only adds its own extras
  styleUrls: ['../sign-in/sign-in.component.css', './sign-up.component.css']
})
export class SignUpComponent {
  readonly steps = [
    { title: 'Create your account', hint: 'Choose your account type and add your details.' },
    { title: 'Almost done', hint: 'Add your location and choose a password.' }
  ];

  step = signal(0);
  private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

  selectedRole = signal<UserRole>('resident');
  showPassword = signal<boolean>(false);
  showConfirmPassword = signal<boolean>(false);
  agreeTerms = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);
  submitSuccess = signal<boolean>(false);
  errorMessage = signal<string>('');

  lgaOptions = [
    'Ikeja',
    'Eti-Osa (Victoria Island / Lekki)',
    'Lagos Island',
    'Surulere',
    'Alimosho',
    'Kosofe',
    'Yaba / Lagos Mainland',
    'Oshodi-Isolo',
    'Ikorodu',
    'Apapa',
    'Other Lagos LGA'
  ];

  formData = {
    fullName: '',
    email: '',
    phone: '',
    lga: 'Ikeja',
    address: '',
    // Business specific
    businessName: '',
    businessCategory: 'Corporate / Office',
    // Security
    password: '',
    confirmPassword: ''
  };

  // A getter, not computed(): formData is not a signal, so computed() would never update
  get passwordStrength() {
    const pwd = this.formData.password;
    if (!pwd) return { score: 0, label: 'None', class: '' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', class: 'strength-weak' };
    if (score <= 3) return { score: 2, label: 'Medium', class: 'strength-medium' };
    return { score: 3, label: 'Strong', class: 'strength-strong' };
  }

  /** Keeps digits only, up to 11, for both typing and pasting. */
  setPhone(value: string, input: HTMLInputElement): void {
    const digits = value.replace(/[^0-9]/g, '').slice(0, 11);
    this.formData.phone = digits;
    if (input.value !== digits) {
      input.value = digits;
    }
  }

  selectRole(role: UserRole): void {
    this.selectedRole.set(role);
    this.errorMessage.set('');
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword.update(v => !v);
  }

  // No social provider is connected yet, so say so instead of failing silently
  socialSignUp(provider: string): void {
    this.errorMessage.set(`${provider} sign-up isn't available yet. Fill in the form instead.`);
  }

  back(): void {
    this.goTo(this.step() - 1);
  }

  onSubmit(): void {
    const error = this.validateStep();
    this.errorMessage.set(error);
    if (error) {
      return;
    }

    if (this.step() < this.steps.length - 1) {
      this.goTo(this.step() + 1);
      return;
    }

    this.isSubmitting.set(true);

    // Simulate account creation
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
    }, 1400);
  }

  private goTo(step: number): void {
    this.errorMessage.set('');
    this.step.set(step);
    // Moves keyboard and screen reader users to the top of the new step
    this.heading()?.nativeElement.focus();
  }

  /** Returns the first problem on the current step, or an empty string. */
  private validateStep(): string {
    const data = this.formData;
    const isBusiness = this.selectedRole() === 'business';

    if (this.step() === 0) {
      if (isBusiness && !data.businessName.trim()) return 'Please enter your business or company name.';
      if (!data.fullName.trim()) {
        return isBusiness ? 'Please enter the contact person’s full name.' : 'Please enter your full name.';
      }
      if (!data.email.trim() || !data.email.includes('@')) return 'Please enter a valid email address.';
      if (!data.phone.trim()) return 'Please provide a contact phone number.';
    } else {
      if (data.password.length < 6) return 'Password must be at least 6 characters long.';
      if (data.password !== data.confirmPassword) return 'Passwords do not match. Please verify and try again.';
      if (!this.agreeTerms()) {
        return 'You must accept the terms of service and LGA privacy guidelines to proceed.';
      }
    }
    return '';
  }
}

import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../../shared/ui/card/card';
import { InputField } from '../../../shared/ui/input/input';
import { Button } from '../../../shared/ui/button/button';
import { AuthActionError, AuthService } from '../../../core/services/auth.service';

function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatIconModule,
    MatCheckboxModule,
    TranslatePipe,
    Card,
    InputField,
    Button,
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.group(
    {
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: passwordsMatchValidator },
  );

  protected readonly submitting = signal(false);
  protected readonly googleSubmitting = signal(false);
  protected readonly formErrorKey = signal<string | null>(null);

  protected nameErrorKey(): string | null {
    const control = this.form.controls.name;
    return control.touched && control.errors ? 'auth.register.errors.nameRequired' : null;
  }

  protected emailErrorKey(): string | null {
    const control = this.form.controls.email;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'auth.register.errors.emailRequired';
    if (control.errors['email']) return 'auth.register.errors.emailInvalid';
    return null;
  }

  protected passwordErrorKey(): string | null {
    const control = this.form.controls.password;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'auth.register.errors.passwordRequired';
    if (control.errors['minlength']) return 'auth.register.errors.passwordMinLength';
    return null;
  }

  protected confirmPasswordErrorKey(): string | null {
    const control = this.form.controls.confirmPassword;
    if (!control.touched) return null;
    if (control.errors?.['required']) return 'auth.register.errors.confirmPasswordRequired';
    if (this.form.errors?.['passwordMismatch'] && control.value) {
      return 'auth.register.errors.passwordMismatch';
    }
    return null;
  }

  protected termsErrorKey(): string | null {
    const control = this.form.controls.acceptTerms;
    return control.touched && control.errors ? 'auth.register.errors.termsRequired' : null;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.formErrorKey.set(null);
    this.submitting.set(true);
    const { name, email, password } = this.form.getRawValue();

    try {
      await this.auth.register(name, email, password);
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.formErrorKey.set(error instanceof AuthActionError ? error.messageKey : 'auth.errors.generic');
    } finally {
      this.submitting.set(false);
    }
  }

  async onGoogleSignIn(): Promise<void> {
    this.formErrorKey.set(null);
    this.googleSubmitting.set(true);

    try {
      await this.auth.loginWithGoogle();
      await this.router.navigateByUrl('/');
    } catch (error) {
      if (error instanceof AuthActionError && error.messageKey === 'auth.errors.popupClosed') {
        return;
      }
      this.formErrorKey.set(error instanceof AuthActionError ? error.messageKey : 'auth.errors.generic');
    } finally {
      this.googleSubmitting.set(false);
    }
  }
}

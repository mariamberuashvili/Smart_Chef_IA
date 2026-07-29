import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../../shared/ui/card/card';
import { InputField } from '../../../shared/ui/input/input';
import { Button } from '../../../shared/ui/button/button';
import { AuthActionError, AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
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
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    rememberMe: [false],
  });

  protected readonly submitting = signal(false);
  protected readonly googleSubmitting = signal(false);
  protected readonly formErrorKey = signal<string | null>(null);

  protected emailErrorKey(): string | null {
    const control = this.form.controls.email;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'auth.login.errors.emailRequired';
    if (control.errors['email']) return 'auth.login.errors.emailInvalid';
    return null;
  }

  protected passwordErrorKey(): string | null {
    const control = this.form.controls.password;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'auth.login.errors.passwordRequired';
    return null;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.formErrorKey.set(null);
    this.submitting.set(true);
    const { email, password } = this.form.getRawValue();

    try {
      await this.auth.login(email, password);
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

import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../../shared/ui/card/card';
import { InputField } from '../../../shared/ui/input/input';
import { Button } from '../../../shared/ui/button/button';
import { AuthActionError, AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-recover-password',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule, TranslatePipe, Card, InputField, Button],
  templateUrl: './recover-password.html',
  styleUrl: './recover-password.scss',
})
export class RecoverPassword {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly formErrorKey = signal<string | null>(null);

  protected emailErrorKey(): string | null {
    const control = this.form.controls.email;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'auth.recoverPassword.errors.emailRequired';
    if (control.errors['email']) return 'auth.recoverPassword.errors.emailInvalid';
    return null;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.formErrorKey.set(null);
    this.submitting.set(true);
    const { email } = this.form.getRawValue();

    try {
      await this.auth.recoverPassword(email);
      this.submitted.set(true);
    } catch (error) {
      this.formErrorKey.set(error instanceof AuthActionError ? error.messageKey : 'auth.errors.generic');
    } finally {
      this.submitting.set(false);
    }
  }
}

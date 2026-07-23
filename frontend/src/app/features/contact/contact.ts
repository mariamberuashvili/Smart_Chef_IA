import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../shared/ui/card/card';
import { Chip } from '../../shared/ui/chip/chip';
import { InputField } from '../../shared/ui/input/input';
import { Button } from '../../shared/ui/button/button';

interface ContactChannel {
  icon: string;
  titleKey: string;
  valueKey: string;
}

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    TranslatePipe,
    Card,
    Chip,
    InputField,
    Button,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly channels: ContactChannel[] = [
    { icon: 'mail', titleKey: 'contact.channels.email.title', valueKey: 'contact.channels.email.value' },
    { icon: 'schedule', titleKey: 'contact.channels.hours.title', valueKey: 'contact.channels.hours.value' },
    { icon: 'help_center', titleKey: 'contact.channels.help.title', valueKey: 'contact.channels.help.value' },
  ];

  protected readonly form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected readonly submitted = signal(false);

  protected nameErrorKey(): string | null {
    const control = this.form.controls.name;
    return control.touched && control.errors ? 'contact.form.errors.nameRequired' : null;
  }

  protected emailErrorKey(): string | null {
    const control = this.form.controls.email;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'contact.form.errors.emailRequired';
    if (control.errors['email']) return 'contact.form.errors.emailInvalid';
    return null;
  }

  protected subjectErrorKey(): string | null {
    const control = this.form.controls.subject;
    return control.touched && control.errors ? 'contact.form.errors.subjectRequired' : null;
  }

  protected messageErrorKey(): string | null {
    const control = this.form.controls.message;
    if (!control.touched || !control.errors) return null;
    if (control.errors['required']) return 'contact.form.errors.messageRequired';
    if (control.errors['minlength']) return 'contact.form.errors.messageMinLength';
    return null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // No backend yet — confirm receipt locally and reset the form.
    this.submitted.set(true);
    this.form.reset();
  }
}

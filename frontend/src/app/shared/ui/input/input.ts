import { Component, computed, effect, forwardRef, input, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export type InputFieldType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel';

@Component({
  selector: 'app-input',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './input.html',
  styleUrl: './input.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputField),
      multi: true,
    },
  ],
})
export class InputField implements ControlValueAccessor {
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly type = input<InputFieldType>('text');
  readonly hint = input<string>();
  readonly errorMessage = input<string>();
  readonly prefixIcon = input<string>();
  readonly suffixIcon = input<string>();
  readonly required = input(false);
  readonly appearance = input<'outline' | 'fill'>('outline');

  protected readonly value = signal('');
  protected readonly disabled = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly resolvedType = computed(() =>
    this.type() === 'password' && this.showPassword() ? 'text' : this.type(),
  );

  private readonly matInputRef = viewChild(MatInput);

  // MatInput only recomputes its error state from `ngControl`, which this
  // ControlValueAccessor-based field never sets. Drive it from the
  // `errorMessage` input instead, so the mat-form-field actually swaps its
  // hint for the mat-error content when a message is provided.
  protected readonly errorStateMatcher: ErrorStateMatcher = {
    isErrorState: () => !!this.errorMessage(),
  };

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    effect(() => {
      this.errorMessage();
      this.matInputRef()?.updateErrorState();
    });
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  onInput(value: string): void {
    this.value.set(value);
    this.onChange(value);
  }

  onBlur(): void {
    this.onTouched();
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((show) => !show);
  }
}

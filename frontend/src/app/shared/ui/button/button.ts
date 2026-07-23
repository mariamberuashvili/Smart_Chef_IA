import { Component, computed, input, output } from '@angular/core';
import { MatButtonModule, MatButtonAppearance } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'icon';
export type ButtonColor = 'primary' | 'tertiary' | 'warn';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  imports: [MatButtonModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  readonly variant = input<ButtonVariant>('filled');
  readonly color = input<ButtonColor>('primary');
  readonly size = input<ButtonSize>('md');
  readonly icon = input<string>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly ariaLabel = input<string>();

  readonly clicked = output<MouseEvent>();

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
  protected readonly spinnerDiameter = computed(() => (this.size() === 'lg' ? 22 : 18));
  protected readonly materialAppearance = computed<MatButtonAppearance>(
    () => this.variant() as MatButtonAppearance,
  );

  onClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      return;
    }
    this.clicked.emit(event);
  }
}

import { Component, computed, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export type SpinnerSize = 'sm' | 'md' | 'lg';

const SIZE_DIAMETERS: Record<SpinnerSize, number> = {
  sm: 20,
  md: 32,
  lg: 48,
};

@Component({
  selector: 'app-spinner',
  imports: [MatProgressSpinnerModule],
  templateUrl: './spinner.html',
  styleUrl: './spinner.scss',
})
export class Spinner {
  readonly size = input<SpinnerSize>('md');
  readonly mode = input<'indeterminate' | 'determinate'>('indeterminate');
  readonly value = input(0);

  protected readonly diameter = computed(() => SIZE_DIAMETERS[this.size()]);
}

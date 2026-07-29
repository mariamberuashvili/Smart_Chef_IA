import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type FabColor = 'primary' | 'tertiary' | 'warn';
export type FabSize = 'regular' | 'mini';

@Component({
  selector: 'app-fab',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './fab.html',
  styleUrl: './fab.scss',
})
export class Fab {
  readonly icon = input.required<string>();
  readonly label = input<string>();
  readonly color = input<FabColor>('primary');
  readonly size = input<FabSize>('regular');
  readonly extended = input(false);
  readonly disabled = input(false);
  readonly fixed = input(false);
  readonly ariaLabel = input<string>();

  readonly clicked = output<void>();
}

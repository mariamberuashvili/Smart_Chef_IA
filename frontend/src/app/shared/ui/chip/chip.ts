import { Component, input, output } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

export type ChipColor = 'neutral' | 'primary' | 'tertiary' | 'success' | 'warning' | 'error';

@Component({
  selector: 'app-chip',
  imports: [MatChipsModule, MatIconModule],
  templateUrl: './chip.html',
  styleUrl: './chip.scss',
})
export class Chip {
  readonly color = input<ChipColor>('neutral');
  readonly icon = input<string>();
  readonly removable = input(false);
  readonly disabled = input(false);

  readonly removed = output<void>();
}

import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

export type CardAppearance = 'outlined' | 'raised' | 'filled';

@Component({
  selector: 'app-card',
  imports: [MatCardModule],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  readonly title = input<string>();
  readonly subtitle = input<string>();
  readonly imageUrl = input<string>();
  readonly appearance = input<CardAppearance>('outlined');
}

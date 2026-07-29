import { Component, input } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';

export type BadgeColor = 'primary' | 'tertiary' | 'warn';
export type BadgeSize = 'small' | 'medium' | 'large';
export type BadgePosition = 'above after' | 'above before' | 'below after' | 'below before';

@Component({
  selector: 'app-badge',
  imports: [MatBadgeModule],
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
})
export class Badge {
  readonly content = input<string | number>('');
  readonly color = input<BadgeColor>('warn');
  readonly size = input<BadgeSize>('medium');
  readonly overlap = input(true);
  readonly hidden = input(false);
  readonly position = input<BadgePosition>('above after');
}

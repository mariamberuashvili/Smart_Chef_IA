import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Button } from '../button/button';

@Component({
  selector: 'app-empty-state',
  imports: [MatIconModule, Button],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  readonly icon = input('inbox');
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly actionLabel = input<string>();

  readonly actionClicked = output<void>();
}

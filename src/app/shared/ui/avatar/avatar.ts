import { Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';

@Component({
  selector: 'app-avatar',
  imports: [MatIconModule, MatRippleModule],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  readonly src = input<string>();
  readonly name = input<string>();
  readonly size = input<AvatarSize>('md');
  readonly shape = input<AvatarShape>('circle');
  readonly clickable = input(false);

  readonly clicked = output<void>();

  protected readonly initials = computed(() => {
    const value = this.name()?.trim();
    if (!value) {
      return '';
    }
    const parts = value.split(/\s+/).slice(0, 2);
    return parts.map((part) => part[0]?.toUpperCase()).join('');
  });

  onClick(): void {
    if (this.clickable()) {
      this.clicked.emit();
    }
  }
}

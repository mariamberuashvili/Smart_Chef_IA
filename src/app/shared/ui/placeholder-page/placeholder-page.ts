import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  selector: 'app-placeholder-page',
  imports: [EmptyState, TranslatePipe],
  templateUrl: './placeholder-page.html',
  styleUrl: './placeholder-page.scss',
})
export class PlaceholderPage {
  private readonly router = inject(Router);

  readonly icon = input.required<string>();
  readonly titleKey = input.required<string>();
  readonly descriptionKey = input.required<string>();

  goHome(): void {
    this.router.navigateByUrl('/');
  }
}

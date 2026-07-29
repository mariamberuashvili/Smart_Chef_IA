import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { TranslatePipe } from '@ngx-translate/core';

export interface SidebarLink {
  path?: string;
  label: string;
  icon: string;
  disabled?: boolean;
}

// Structural only — no auth wiring yet. Entries without a `path` are
// visual placeholders for account sections that don't exist until the
// authentication step lands.
const ACCOUNT_LINKS: SidebarLink[] = [
  { label: 'sidebar.profile', icon: 'person', disabled: true },
  { label: 'sidebar.myRecipes', icon: 'menu_book', disabled: true },
  { path: '/favorites', label: 'sidebar.favorites', icon: 'favorite' },
  { label: 'sidebar.settings', icon: 'settings', disabled: true },
];

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatDividerModule, TranslatePipe],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly userName = input<string>();
  readonly userEmail = input<string>();

  protected readonly links = ACCOUNT_LINKS;
}

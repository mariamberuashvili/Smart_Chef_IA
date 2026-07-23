import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { MAIN_NAV_LINKS } from '../nav-links';

@Component({
  selector: 'app-mobile-nav',
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatButtonModule, TranslatePipe],
  templateUrl: './mobile-nav.html',
  styleUrl: './mobile-nav.scss',
})
export class MobileNav {
  protected readonly links = MAIN_NAV_LINKS;

  readonly linkActivated = output<void>();
  readonly closed = output<void>();
}

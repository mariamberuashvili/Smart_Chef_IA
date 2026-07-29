import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { MobileNav } from './layout/mobile-nav/mobile-nav';

// Auth pages own their full-height layout and shouldn't show the site footer.
const NO_FOOTER_PATHS = ['/login', '/register', '/recover-password'];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSidenavModule, Navbar, Footer, MobileNav],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);

  protected readonly isMobileNavOpen = signal(false);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly showFooter = computed(
    () => !NO_FOOTER_PATHS.some((path) => this.currentUrl().split('?')[0] === path),
  );
}

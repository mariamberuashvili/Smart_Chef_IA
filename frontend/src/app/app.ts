import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { MobileNav } from './layout/mobile-nav/mobile-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSidenavModule, Navbar, Footer, MobileNav],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly isMobileNavOpen = signal(false);
}

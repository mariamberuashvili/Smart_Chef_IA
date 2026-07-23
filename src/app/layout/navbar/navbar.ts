import { Component, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { TranslatePipe } from '@ngx-translate/core';
import { ThemeService } from '../../core/services/theme.service';
import { AVAILABLE_LANGUAGES, AppLanguage, LanguageService } from '../../core/services/language.service';
import { AuthService } from '../../core/services/auth.service';
import { slideDownAnimation } from '../../shared/animations/animations';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  animations: [slideDownAnimation],
})
export class Navbar {
  protected readonly theme = inject(ThemeService);
  protected readonly language = inject(LanguageService);
  protected readonly auth = inject(AuthService);

  protected readonly languages = AVAILABLE_LANGUAGES;

  readonly menuToggle = output<void>();

  selectLanguage(lang: AppLanguage): void {
    this.language.setLanguage(lang);
  }

  logout(): void {
    void this.auth.logout();
  }
}

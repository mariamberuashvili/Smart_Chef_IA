import { Injectable, effect, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type AppLanguage = 'es' | 'en' | 'ca';

const STORAGE_KEY = 'smartchef-lang';
export const AVAILABLE_LANGUAGES: AppLanguage[] = ['es', 'en', 'ca'];
const DEFAULT_LANGUAGE: AppLanguage = 'es';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);

  readonly currentLang = signal<AppLanguage>(this.getInitialLanguage());

  constructor() {
    effect(() => {
      const lang = this.currentLang();
      this.translate.use(lang);
      document.documentElement.lang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
    });
  }

  setLanguage(lang: AppLanguage): void {
    this.currentLang.set(lang);
  }

  private getInitialLanguage(): AppLanguage {
    const stored = localStorage.getItem(STORAGE_KEY) as AppLanguage | null;
    if (stored && AVAILABLE_LANGUAGES.includes(stored)) {
      return stored;
    }
    const browserLang = navigator.language?.slice(0, 2) as AppLanguage;
    return AVAILABLE_LANGUAGES.includes(browserLang) ? browserLang : DEFAULT_LANGUAGE;
  }
}

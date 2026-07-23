import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Chip } from '../../shared/ui/chip/chip';
import { SearchBar } from '../../shared/ui/search-bar/search-bar';
import { EmptyState } from '../../shared/ui/empty-state/empty-state';

interface HelpItem {
  key: string;
  questionKey: string;
  answerKey: string;
}

const HELP_ITEMS: HelpItem[] = [
  { key: 'q1', questionKey: 'help.items.q1.question', answerKey: 'help.items.q1.answer' },
  { key: 'q2', questionKey: 'help.items.q2.question', answerKey: 'help.items.q2.answer' },
  { key: 'q3', questionKey: 'help.items.q3.question', answerKey: 'help.items.q3.answer' },
  { key: 'q4', questionKey: 'help.items.q4.question', answerKey: 'help.items.q4.answer' },
  { key: 'q5', questionKey: 'help.items.q5.question', answerKey: 'help.items.q5.answer' },
  { key: 'q6', questionKey: 'help.items.q6.question', answerKey: 'help.items.q6.answer' },
  { key: 'q7', questionKey: 'help.items.q7.question', answerKey: 'help.items.q7.answer' },
  { key: 'q8', questionKey: 'help.items.q8.question', answerKey: 'help.items.q8.answer' },
];

@Component({
  selector: 'app-help',
  imports: [RouterLink, MatIconModule, MatExpansionModule, TranslatePipe, Chip, SearchBar, EmptyState],
  templateUrl: './help.html',
  styleUrl: './help.scss',
})
export class Help {
  private readonly translate = inject(TranslateService);

  protected readonly query = signal('');

  // `instant()` reads whatever is currently loaded, so the filter must
  // re-run when the active language changes, not just when the query does.
  protected readonly filteredItems = computed(() => {
    this.translate.currentLang();
    const query = this.query().trim().toLowerCase();
    if (!query) {
      return HELP_ITEMS;
    }
    return HELP_ITEMS.filter((item) => {
      const question = this.translate.instant(item.questionKey).toLowerCase();
      const answer = this.translate.instant(item.answerKey).toLowerCase();
      return question.includes(query) || answer.includes(query);
    });
  });

  onSearch(value: string): void {
    this.query.set(value);
  }
}

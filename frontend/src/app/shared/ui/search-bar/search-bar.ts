import { Component, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBar {
  readonly placeholder = input('');
  readonly debounceMs = input(300);

  readonly search = output<string>();

  protected readonly value = signal('');
  private readonly input$ = new Subject<string>();

  constructor() {
    this.input$
      .pipe(debounceTime(this.debounceMs()), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((value) => this.search.emit(value));
  }

  onInput(value: string): void {
    this.value.set(value);
    this.input$.next(value);
  }

  clear(): void {
    this.value.set('');
    this.input$.next('');
  }
}

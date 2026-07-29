import { Component, inject, input } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class Dialog {
  readonly title = input<string>();
  readonly showCloseButton = input(true);

  private readonly dialogRef = inject(MatDialogRef, { optional: true });

  close(result?: unknown): void {
    this.dialogRef?.close(result);
  }
}

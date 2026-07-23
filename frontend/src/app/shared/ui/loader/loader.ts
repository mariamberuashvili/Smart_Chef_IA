import { Component, input } from '@angular/core';
import { Spinner } from '../spinner/spinner';

@Component({
  selector: 'app-loader',
  imports: [Spinner],
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader {
  readonly message = input<string>();
  readonly fullScreen = input(false);
  readonly overlay = input(true);
}

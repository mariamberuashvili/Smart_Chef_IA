import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../shared/ui/card/card';
import { Chip } from '../../shared/ui/chip/chip';
import { fadeInAnimation, slideUpAnimation, staggerListAnimation } from '../../shared/animations/animations';

interface Value {
  icon: string;
  key: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, MatIconModule, TranslatePipe, Card, Chip],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  animations: [fadeInAnimation, slideUpAnimation, staggerListAnimation],
})
export class About {
  protected readonly values: Value[] = [
    { icon: 'eco', key: 'waste' },
    { icon: 'diversity_3', key: 'accessibility' },
    { icon: 'verified_user', key: 'trust' },
    { icon: 'auto_awesome', key: 'innovation' },
  ];
}

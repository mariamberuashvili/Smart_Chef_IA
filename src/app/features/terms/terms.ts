import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../shared/ui/card/card';
import { Chip } from '../../shared/ui/chip/chip';

interface LegalSection {
  key: string;
  icon: string;
}

@Component({
  selector: 'app-terms',
  imports: [MatIconModule, TranslatePipe, Card, Chip],
  templateUrl: './terms.html',
  styleUrl: './terms.scss',
})
export class Terms {
  protected readonly sections: LegalSection[] = [
    { key: 'acceptance', icon: 'task_alt' },
    { key: 'useOfService', icon: 'touch_app' },
    { key: 'accounts', icon: 'account_circle' },
    { key: 'aiContent', icon: 'smart_toy' },
    { key: 'intellectualProperty', icon: 'copyright' },
    { key: 'liability', icon: 'gpp_maybe' },
    { key: 'changesToService', icon: 'update' },
    { key: 'governingLaw', icon: 'balance' },
    { key: 'contact', icon: 'mail' },
  ];
}

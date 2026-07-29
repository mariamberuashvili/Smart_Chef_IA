import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../shared/ui/card/card';
import { Chip } from '../../shared/ui/chip/chip';

interface LegalSection {
  key: string;
  icon: string;
  items?: string[];
}

@Component({
  selector: 'app-privacy',
  imports: [MatIconModule, TranslatePipe, Card, Chip],
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class Privacy {
  protected readonly sections: LegalSection[] = [
    { key: 'intro', icon: 'info' },
    { key: 'dataCollected', icon: 'folder_shared', items: ['account', 'usage', 'device'] },
    { key: 'dataUse', icon: 'insights' },
    { key: 'cookies', icon: 'cookie' },
    { key: 'sharing', icon: 'share' },
    { key: 'rights', icon: 'verified_user', items: ['access', 'rectify', 'delete', 'portability', 'object'] },
    { key: 'security', icon: 'lock' },
    { key: 'changes', icon: 'update' },
    { key: 'contact', icon: 'mail' },
  ];
}

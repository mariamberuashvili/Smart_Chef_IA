import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, MatIconModule, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly year = new Date().getFullYear();

  protected readonly columns = [
    {
      title: 'footer.product.title',
      links: [
        { label: 'footer.product.recipes', path: '/recipes' },
        { label: 'footer.product.chefAi', path: '/recipes' },
      ],
    },
    {
      title: 'footer.company.title',
      links: [{ label: 'footer.company.about', path: '/about' }],
    },
    {
      title: 'footer.legal.title',
      links: [{ label: 'footer.legal.privacy', path: '/privacy' }],
    },
  ];
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../shared/ui/card/card';
import { Chip } from '../../shared/ui/chip/chip';
import {
  fadeInAnimation,
  slideInSideAnimation,
  slideUpAnimation,
  staggerListAnimation,
} from '../../shared/animations/animations';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface Spotlight {
  key: string;
  color: 'ai' | 'nutrition';
  eyebrow: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
  reverse: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule, MatExpansionModule, TranslatePipe, Card, Chip],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  animations: [fadeInAnimation, slideUpAnimation, slideInSideAnimation, staggerListAnimation],
})
export class Home {
  protected readonly features: Feature[] = [
    {
      icon: 'auto_awesome',
      title: 'home.features.ai.title',
      description: 'home.features.ai.description',
    },
    {
      icon: 'kitchen',
      title: 'home.features.pantry.title',
      description: 'home.features.pantry.description',
    },
    {
      icon: 'favorite',
      title: 'home.features.favorites.title',
      description: 'home.features.favorites.description',
    },
    {
      icon: 'language',
      title: 'home.features.multilanguage.title',
      description: 'home.features.multilanguage.description',
    },
  ];

  protected readonly steps: Step[] = [
    { number: '1', title: 'home.steps.one.title', description: 'home.steps.one.description' },
    { number: '2', title: 'home.steps.two.title', description: 'home.steps.two.description' },
    { number: '3', title: 'home.steps.three.title', description: 'home.steps.three.description' },
  ];

  protected readonly benefits: Benefit[] = [
    {
      icon: 'schedule',
      title: 'home.benefits.items.time.title',
      description: 'home.benefits.items.time.description',
    },
    {
      icon: 'eco',
      title: 'home.benefits.items.waste.title',
      description: 'home.benefits.items.waste.description',
    },
    {
      icon: 'monitor_heart',
      title: 'home.benefits.items.health.title',
      description: 'home.benefits.items.health.description',
    },
    {
      icon: 'school',
      title: 'home.benefits.items.learn.title',
      description: 'home.benefits.items.learn.description',
    },
  ];

  protected readonly spotlights: Spotlight[] = [
    {
      key: 'ai',
      color: 'ai',
      eyebrow: 'home.ai.eyebrow',
      icon: 'auto_awesome',
      title: 'home.ai.title',
      description: 'home.ai.description',
      points: ['home.ai.points.p1', 'home.ai.points.p2', 'home.ai.points.p3'],
      reverse: false,
    },
    {
      key: 'nutrition',
      color: 'nutrition',
      eyebrow: 'home.nutrition.eyebrow',
      icon: 'local_dining',
      title: 'home.nutrition.title',
      description: 'home.nutrition.description',
      points: ['home.nutrition.points.p1', 'home.nutrition.points.p2', 'home.nutrition.points.p3'],
      reverse: true,
    },
    {
      key: 'pwa',
      color: 'ai',
      eyebrow: 'home.pwa.eyebrow',
      icon: 'install_mobile',
      title: 'home.pwa.title',
      description: 'home.pwa.description',
      points: ['home.pwa.points.p1', 'home.pwa.points.p2', 'home.pwa.points.p3'],
      reverse: false,
    },
  ];

  protected readonly faqItems: FaqItem[] = [
    { question: 'home.faq.items.q1.question', answer: 'home.faq.items.q1.answer' },
    { question: 'home.faq.items.q2.question', answer: 'home.faq.items.q2.answer' },
    { question: 'home.faq.items.q3.question', answer: 'home.faq.items.q3.answer' },
    { question: 'home.faq.items.q4.question', answer: 'home.faq.items.q4.answer' },
    { question: 'home.faq.items.q5.question', answer: 'home.faq.items.q5.answer' },
  ];
}

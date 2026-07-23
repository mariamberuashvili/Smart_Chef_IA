import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

/** Simple opacity fade, for sections/panels appearing on initial render. */
export const fadeInAnimation = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate(`420ms ${EASING}`, style({ opacity: 1 })),
  ]),
]);

/** Fade combined with an upward slide, for hero/CTA blocks. */
export const slideUpAnimation = trigger('slideUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(24px)' }),
    animate(`480ms ${EASING}`, style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

/** Slides in from the left or right — params.offset controls direction/distance. */
export const slideInSideAnimation = trigger('slideInSide', [
  transition(
    ':enter',
    [
      style({ opacity: 0, transform: 'translateX({{ offset }}px)' }),
      animate(`520ms ${EASING}`, style({ opacity: 1, transform: 'translateX(0)' })),
    ],
    { params: { offset: -40 } },
  ),
]);

/** Slides the navbar down from above on first paint. */
export const slideDownAnimation = trigger('slideDown', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-100%)' }),
    animate(`420ms ${EASING}`, style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

/**
 * Staggered entrance for a list of children (cards, chips, FAQ items…).
 * Bind on the *container* — Angular detects the newly-inserted children
 * because they enter in the same change-detection cycle as the container.
 */
export const staggerListAnimation = trigger('staggerList', [
  transition(':enter', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(16px)' }),
        stagger(90, animate(`400ms ${EASING}`, style({ opacity: 1, transform: 'translateY(0)' }))),
      ],
      { optional: true },
    ),
  ]),
]);

export interface NavLink {
  path: string;
  label: string;
  icon: string;
}

export const MAIN_NAV_LINKS: NavLink[] = [
  { path: '/', label: 'nav.home', icon: 'home' },
  { path: '/recipes', label: 'nav.chefAi', icon: 'auto_awesome' },
  { path: '/recipes', label: 'nav.recipes', icon: 'restaurant' },
  { path: '/about', label: 'nav.about', icon: 'info' },
];

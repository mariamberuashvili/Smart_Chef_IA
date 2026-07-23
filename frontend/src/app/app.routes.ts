import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'SmartChef AI',
  },
  {
    path: 'recipes',
    loadComponent: () => import('./features/recipes/recipes').then((m) => m.Recipes),
    title: 'Recetas · SmartChef AI',
  },
  {
    path: 'favorites',
    loadComponent: () => import('./features/favorites/favorites').then((m) => m.Favorites),
    title: 'Favoritos · SmartChef AI',
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
    title: 'Sobre nosotros · SmartChef AI',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
    title: 'Contacto · SmartChef AI',
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy').then((m) => m.Privacy),
    title: 'Política de privacidad · SmartChef AI',
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/terms/terms').then((m) => m.Terms),
    title: 'Términos y condiciones · SmartChef AI',
  },
  {
    path: 'help',
    loadComponent: () => import('./features/help/help').then((m) => m.Help),
    title: 'Centro de ayuda · SmartChef AI',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
    title: 'Iniciar sesión · SmartChef AI',
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
    title: 'Crear cuenta · SmartChef AI',
  },
  {
    path: 'recover-password',
    loadComponent: () =>
      import('./features/auth/recover-password/recover-password').then((m) => m.RecoverPassword),
    title: 'Recuperar contraseña · SmartChef AI',
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
    title: 'Página no encontrada · SmartChef AI',
  },
];

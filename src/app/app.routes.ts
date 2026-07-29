import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'SmartChef AI',
  },
  {
    path: 'chef-ai',
    loadComponent: () => import('./features/chef-ai/chef-ai').then((m) => m.ChefAi),
    title: 'Chef IA · SmartChef AI',
  },
  {
    path: 'recipes',
    loadComponent: () => import('./features/recipes/recipes').then((m) => m.Recipes),
    title: 'Recetas · SmartChef AI',
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
    title: 'Sobre nosotros · SmartChef AI',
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

import { Routes } from '@angular/router';
const section = (path: string) => ({
  path,
  data: { section: path },
  loadComponent: () => import('./features/section/section').then((m) => m.SectionPage),
});
export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  {
    path: 'about',
    loadComponent: () => import('./features/team/team').then((m) => m.TeamDirectory),
  },
  {
    path: 'team',
    loadComponent: () => import('./features/team/team').then((m) => m.TeamDirectory),
  },
  {
    path: 'team/:slug',
    loadComponent: () => import('./features/team/profile').then((m) => m.TeamProfile),
  },
  section('engineering'),
  section('creative'),
  section('studios'),
  section('labs'),
  section('projects'),
  section('insights'),
  section('careers'),
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];

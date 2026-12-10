import { Routes } from '@angular/router';
const section = (path: string) => ({
  path,
  data: { section: path },
  loadComponent: () => import('./features/section/section').then((m) => m.SectionPage),
});
export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  section('about'),
  section('engineering'),
  section('creative'),
  section('studios'),
  section('labs'),
  section('projects'),
  section('team'),
  section('insights'),
  section('careers'),
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];

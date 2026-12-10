import { computed, inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
type Locale = 'en' | 'es';
const copy = {
  en: {
    skip: 'Skip to content',
    home: 'Home',
    about: 'About',
    engineering: 'Engineering',
    creative: 'Creative',
    projects: 'Projects',
    contact: 'Let’s talk',
    studios: 'Studios',
    labs: 'Labs',
    team: 'Team',
    insights: 'Insights',
    careers: 'Careers',
    language: 'Switch language',
  },
  es: {
    skip: 'Ir al contenido',
    home: 'Inicio',
    about: 'Nosotros',
    engineering: 'Ingeniería',
    creative: 'Creatividad',
    projects: 'Proyectos',
    contact: 'Hablemos',
    studios: 'Estudios',
    labs: 'Laboratorios',
    team: 'Equipo',
    insights: 'Ideas',
    careers: 'Carreras',
    language: 'Cambiar idioma',
  },
} as const;
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  readonly locale = signal<Locale>('en');
  readonly labels = computed(() => copy[this.locale()]);
  t(key: keyof typeof copy.en): string {
    return this.labels()[key];
  }
  toggle(): void {
    this.locale.update((locale) => (locale === 'en' ? 'es' : 'en'));
    this.document.documentElement.lang = this.locale();
  }
}

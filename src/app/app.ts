import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService } from './core/i18n.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <a class="skip-link" href="#main">{{ i18n.t('skip') }}</a>
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="TECHMONT home"
        ><span class="brand-mark">T<span>.</span></span
        ><span>TECHMONT<small>GLOBAL TECHNOLOGY + CREATIVE COMPANY</small></span></a
      >
      <nav aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">{{
          i18n.t('home')
        }}</a><a routerLink="/about" routerLinkActive="active">{{ i18n.t('about') }}</a
        ><a routerLink="/engineering" routerLinkActive="active">{{ i18n.t('engineering') }}</a
        ><a routerLink="/creative" routerLinkActive="active">{{ i18n.t('creative') }}</a
        ><a routerLink="/projects" routerLinkActive="active">{{ i18n.t('projects') }}</a>
      </nav>
      <div class="header-actions">
        <button
          class="language"
          type="button"
          (click)="i18n.toggle()"
          [attr.aria-label]="i18n.t('language')"
        >
          {{ i18n.locale() === 'en' ? 'ES' : 'EN' }}</button><a
          class="button button-small"
          routerLink="/contact"
          >{{ i18n.t('contact') }} ↗</a
        >
      </div>
    </header>
    <main id="main"><router-outlet /></main>
    <footer class="site-footer">
      <div>
        <strong>TECHMONT<span class="accent">.</span></strong>
        <p>From the South. For the World.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a routerLink="/studios">{{ i18n.t('studios') }}</a><a routerLink="/labs">{{
          i18n.t('labs')
        }}</a
        ><a routerLink="/team">{{ i18n.t('team') }}</a
        ><a routerLink="/insights">{{ i18n.t('insights') }}</a
        ><a routerLink="/careers">{{ i18n.t('careers') }}</a>
      </nav>
      <small>© {{ year }} TECHMONT</small>
    </footer>
  `,
})
export class App {
  readonly i18n = inject(I18nService);
  readonly year = new Date().getFullYear();
}

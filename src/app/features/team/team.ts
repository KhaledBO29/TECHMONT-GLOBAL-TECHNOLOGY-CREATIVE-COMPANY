import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';
import { teamFilters, teamMembers } from './team-data';

@Component({
  imports: [FormsModule, RouterLink],
  template: `
    <section class="about-hero section-pad">
      <div>
        <p class="eyebrow">COMPANY / 01</p>
        <h1>
          {{ spanish() ? 'Diferentes talentos.' : 'Different talents.' }}<br /><span>{{
            spanish() ? 'Una misma visión.' : 'One shared vision.'
          }}</span>
        </h1>
        <p class="inner-lead">
          {{
            spanish()
              ? 'TECHMONT conecta ingeniería de software, innovación, diseño estratégico y producción audiovisual. Un equipo multidisciplinario desde Pasto, Colombia.'
              : 'TECHMONT connects software engineering, innovation, strategic design and audiovisual production. A multidisciplinary team from Pasto, Colombia.'
          }}
        </p>
      </div>
      <div class="about-system" aria-label="Engineering, design and production connected">
        <span>01 / ENGINEERING</span><span>02 / DESIGN</span>
        <div class="system-orbit"><b>T.</b></div>
        <span>03 / PRODUCTION</span>
        <small>TECHMONT SYSTEM / 001 <i>PASTO · COLOMBIA</i></small>
      </div>
    </section>
    <div class="metrics-strip">
      <div>
        <b>15</b><span>{{ spanish() ? 'Integrantes' : 'Team members' }}</span>
      </div>
      <div>
        <b>02</b><span>{{ spanish() ? 'Cofundadores' : 'Co-founders' }}</span>
      </div>
      <div>
        <b>03</b><span>{{ spanish() ? 'Unidades de negocio' : 'Business units' }}</span>
      </div>
      <div>
        <b>05</b><span>{{ spanish() ? 'Divisiones comerciales' : 'Service divisions' }}</span>
      </div>
    </div>
    <section class="team-section section-pad">
      <div class="section-heading">
        <p class="eyebrow">01 / FOUNDERS & LEADERSHIP</p>
        <h2>{{ spanish() ? 'Los cofundadores.' : 'The co-founders.' }}</h2>
      </div>
      <div class="founder-grid">
        @for (member of founders; track member.slug) {
          <article class="founder-card">
            <div class="team-avatar founder-avatar">
              <span>TM / {{ member.founder ? '01' : '02' }}</span
              ><b>{{ initials(member.name) }}</b
              ><small>{{ spanish() ? 'RETRATO POR INCORPORAR' : 'PORTRAIT TO COME' }}</small>
            </div>
            <div class="member-copy">
              <span class="eyebrow">CO-FOUNDER</span>
              <h3>{{ member.name }}</h3>
              <strong>{{ member.role }}</strong>
              @if (member.institution) {
                <p class="member-institution">{{ member.institution }}</p>
              }
              <p>{{ member.bio }}</p>
              <div class="tag-list">
                @for (skill of member.specialties.slice(0, 4); track skill) {
                  <span>{{ skill }}</span>
                }
              </div>
              <a class="text-link" [routerLink]="['/team', member.slug]"
                >{{ spanish() ? 'Ver perfil' : 'View profile' }} ↗</a
              >
            </div>
          </article>
        }
      </div>
    </section>
    <section class="team-section section-pad directory-section">
      <div class="directory-heading">
        <div class="section-heading">
          <p class="eyebrow">02 / OUR PEOPLE</p>
          <h2>
            {{
              spanish()
                ? 'Las personas detrás de cada solución.'
                : 'The people behind every solution.'
            }}
          </h2>
        </div>
        <p>
          {{
            spanish()
              ? 'Conoce las especialidades de los 15 integrantes, incluidos nuestros dos cofundadores.'
              : 'Explore the specialties of all 15 team members, including our two co-founders.'
          }}
        </p>
      </div>
      <div class="directory-controls">
        <div class="filter-list" aria-label="Filter team members">
          @for (filter of filters; track filter) {
            <button
              type="button"
              [class.selected]="activeFilter() === filter"
              (click)="activeFilter.set(filter)"
            >
              {{ filter }}
            </button>
          }
        </div>
        <label class="team-search"
          ><span class="visually-hidden">Search team</span
          ><input
            [ngModel]="query()"
            (ngModelChange)="query.set($event)"
            [placeholder]="
              spanish() ? 'Buscar por nombre o especialidad' : 'Search name or specialty'
            "
        /></label>
      </div>
      <p class="result-count">
        {{ visibleMembers().length }} {{ spanish() ? 'de 15 resultados' : 'of 15 results' }}
      </p>
      <div class="team-grid">
        @for (member of visibleMembers(); track member.slug) {
          <article class="team-card">
            <div class="team-avatar">
              <span>TM / {{ ('0' + (teamMembers.indexOf(member) + 1)).slice(-2) }}</span
              ><b>{{ initials(member.name) }}</b
              ><small>{{ spanish() ? 'RETRATO POR INCORPORAR' : 'PORTRAIT TO COME' }}</small>
            </div>
            <div class="team-card-copy">
              <span class="eyebrow">{{ member.group }}</span>
              <h3>
                {{ member.name }}
                @if (member.alias) {
                  <small>({{ member.alias }})</small>
                }
              </h3>
              <strong>{{ member.role }}</strong>
              @if (member.institution) {
                <p class="member-institution">{{ member.institution }}</p>
              }
              <div class="tag-list">
                @for (skill of member.specialties.slice(0, 4); track skill) {
                  <span>{{ skill }}</span>
                }
              </div>
              <a class="text-link" [routerLink]="['/team', member.slug]"
                >{{ spanish() ? 'Ver perfil' : 'View profile' }} ↗</a
              >
            </div>
          </article>
        }
      </div>
      @if (visibleMembers().length === 0) {
        <p class="empty-state">
          {{
            spanish()
              ? 'No encontramos perfiles con esos criterios.'
              : 'No profiles match those criteria.'
          }}
        </p>
      }
      <p class="directory-note">
        {{
          spanish()
            ? 'Los cofundadores también aparecen en el directorio: son los mismos perfiles, no integrantes adicionales.'
            : 'The co-founders also appear in the directory: these are the same profiles, not additional members.'
        }}
      </p>
    </section>
    <section class="team-section section-pad culture-section">
      <p class="eyebrow">03 / OUR CULTURE</p>
      <h2>{{ spanish() ? 'Construir con propósito.' : 'Build with purpose.' }}</h2>
      <div class="culture-grid">
        <article>
          <h3>{{ spanish() ? 'Nuestra historia' : 'Our story' }}</h3>
          <p>
            {{
              spanish()
                ? 'TECHMONT surge de la visión de Khaled Benavides y Julio Bolaños de reunir ingeniería de software y producción creativa en una misma organización.'
                : 'TECHMONT grew from Khaled Benavides and Julio Bolaños’ vision to bring software engineering and creative production together.'
            }}
          </p>
        </article>
        <article>
          <h3>{{ spanish() ? 'Misión y visión' : 'Mission & vision' }}</h3>
          <p>
            {{
              spanish()
                ? 'Transformar necesidades empresariales en soluciones tecnológicas, visuales y comerciales, y consolidar una firma colombiana con proyección nacional e internacional.'
                : 'Turn business needs into technology, visual and commercial solutions, and build a Colombian company with national and international reach.'
            }}
          </p>
        </article>
      </div>
      <div class="tag-list values-list">
        <span>Precisión tecnológica</span><span>Creatividad con propósito</span
        ><span>Trabajo multidisciplinario</span><span>Calidad de producto</span
        ><span>Responsabilidad</span><span>Seguridad</span>
      </div>
    </section>
  `,
})
export class TeamDirectory {
  readonly i18n = inject(I18nService);
  readonly teamMembers = teamMembers;
  readonly filters = teamFilters;
  readonly founders = teamMembers.filter((member) => member.founder);
  readonly activeFilter = signal('Todos');
  readonly query = signal('');
  spanish(): boolean {
    return this.i18n.locale() !== 'en';
  }
  readonly visibleMembers = computed(() => {
    const filter = this.activeFilter();
    const query = this.query().trim().toLocaleLowerCase();
    return teamMembers.filter((member) => {
      const matchesFilter =
        filter === 'Todos' ||
        member.group === filter ||
        member.departments?.includes(filter) ||
        (filter === 'Arquitectura' &&
          member.specialties.some((skill) => skill.toLowerCase().includes('arquitectura'))) ||
        (filter === 'Mobile' &&
          member.specialties.some((skill) => skill.toLowerCase().includes('móvil'))) ||
        (filter === '3D / AR' &&
          member.specialties.some((skill) => /3d|ar|realidad aumentada/i.test(skill)));
      return (
        matchesFilter &&
        (!query ||
          `${member.name} ${member.alias ?? ''} ${member.role} ${member.specialties.join(' ')}`
            .toLocaleLowerCase()
            .includes(query))
      );
    });
  });
  initials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }
}

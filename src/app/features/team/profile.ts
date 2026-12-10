import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { teamMembers } from './team-data';

@Component({
  imports: [RouterLink],
  template: `
    @if (member) {
      <section class="profile-hero section-pad">
        <a class="text-link" routerLink="/about">← Volver al equipo</a>
        <div class="profile-layout">
          <div class="team-avatar profile-avatar">
            <b>{{ initials(member.name) }}</b><small>RETRATO POR INCORPORAR</small>
          </div>
          <div>
            <p class="eyebrow">TECHMONT / {{ member.group }}</p>
            <h1>
              {{ member.name }}
              @if (member.alias) {
                <span>({{ member.alias }})</span>
              }
            </h1>
            <p class="inner-lead">{{ member.role }}</p>
            @if (member.institution) {
              <p class="member-institution">{{ member.institution }}</p>
            }
            <p class="profile-bio">{{ member.bio }}</p>
            <div class="tag-list">
              @for (skill of member.specialties; track skill) {
                <span>{{ skill }}</span>
              }
            </div>
          </div>
        </div>
      </section>
    } @else {
      <section class="inner-hero section-pad">
        <p class="eyebrow">TECHMONT / 404</p>
        <h1>Perfil no encontrado.</h1>
        <a class="button" routerLink="/about">Volver al equipo ↗</a>
      </section>
    }
  `,
})
export class TeamProfile {
  private readonly route = inject(ActivatedRoute);
  readonly member = teamMembers.find(
    (profile) => profile.slug === this.route.snapshot.paramMap.get('slug'),
  );
  initials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }
}

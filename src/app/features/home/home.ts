import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';
@Component({
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-inner">
        <p class="eyebrow">
          <span class="signal-dot"></span>
          {{
            i18n.locale() === 'en'
              ? 'INDEPENDENT BY DESIGN. GLOBAL BY AMBITION.'
              : 'INDEPENDIENTES POR DISEÑO. GLOBALES POR AMBICIÓN.'
          }}
        </p>
        <h1>
          {{ i18n.locale() === 'en' ? 'We build what’s' : 'Construimos lo que' }}<br /><em>{{
            i18n.locale() === 'en' ? 'next.' : 'viene.'
          }}</em>
        </h1>
        <p class="hero-lead">
          {{
            i18n.locale() === 'en'
              ? 'A multidisciplinary collective of engineers, designers and image makers creating ambitious digital experiences from southern Colombia to the world.'
              : 'Un colectivo multidisciplinario de ingenieros, diseñadores y creadores visuales que construye experiencias digitales desde el sur de Colombia para el mundo.'
          }}
        </p>
        <div class="hero-ctas">
          <a class="button" routerLink="/contact"
            >{{ i18n.locale() === 'en' ? 'Start a project' : 'Iniciar un proyecto' }} ↗</a
          ><a class="text-link" routerLink="/about"
            >{{ i18n.locale() === 'en' ? 'Discover TECHMONT' : 'Conoce TECHMONT' }} ↗</a
          >
        </div>
        <div class="hero-bottom">
          <span>01 / 03</span
          ><span
            >{{ i18n.locale() === 'en' ? 'SCROLL TO EXPLORE' : 'DESLIZA PARA EXPLORAR' }} ↓</span
          >
        </div>
      </div>
      <div class="hero-orbit" aria-hidden="true">
        <div class="orbit-core">T.</div>
        <span class="orbit orbit-one"></span><span class="orbit orbit-two"></span>
      </div>
    </section>
    <section class="intro section-pad">
      <div>
        <p class="eyebrow">
          {{ i18n.locale() === 'en' ? 'THE TECHMONT APPROACH' : 'EL ENFOQUE TECHMONT' }}
        </p>
        <h2>
          {{
            i18n.locale() === 'en'
              ? 'One partner. Every dimension of digital.'
              : 'Un aliado. Todas las dimensiones de lo digital.'
          }}
        </h2>
      </div>
      <p>
        {{
          i18n.locale() === 'en'
            ? 'Strategy, technology and creativity work better together. We bring the right disciplines to the same table and turn complex challenges into clear, useful experiences.'
            : 'La estrategia, la tecnología y la creatividad funcionan mejor juntas. Reunimos las disciplinas adecuadas para convertir desafíos complejos en experiencias claras y útiles.'
        }}
      </p>
    </section>
    <section class="services section-pad">
      <div class="section-heading">
        <p class="eyebrow">{{ i18n.locale() === 'en' ? 'WHAT WE DO' : 'LO QUE HACEMOS' }}</p>
        <h2>
          {{
            i18n.locale() === 'en'
              ? 'Built to connect ideas with impact.'
              : 'Ideas conectadas con impacto.'
          }}
        </h2>
      </div>
      <div class="service-grid">
        <a routerLink="/engineering" class="service-card"
          ><span class="service-number">01 /</span><span class="service-symbol">⌘</span>
          <h3>{{ i18n.t('engineering') }}</h3>
          <p>
            {{
              i18n.locale() === 'en'
                ? 'Software architecture, full stack platforms and products made to scale.'
                : 'Arquitectura de software, plataformas full stack y productos preparados para crecer.'
            }}
          </p>
          <span class="card-arrow">↗</span></a
        ><a routerLink="/creative" class="service-card"
          ><span class="service-number">02 /</span><span class="service-symbol">✳</span>
          <h3>{{ i18n.t('creative') }}</h3>
          <p>
            {{
              i18n.locale() === 'en'
                ? 'Brand identity, digital design and expressive visual systems.'
                : 'Identidad de marca, diseño digital y sistemas visuales expresivos.'
            }}
          </p>
          <span class="card-arrow">↗</span></a
        ><a routerLink="/studios" class="service-card"
          ><span class="service-number">03 /</span><span class="service-symbol">◎</span>
          <h3>{{ i18n.t('studios') }}</h3>
          <p>
            {{
              i18n.locale() === 'en'
                ? 'Photography, moving image and content with a point of view.'
                : 'Fotografía, imagen en movimiento y contenido con una mirada propia.'
            }}
          </p>
          <span class="card-arrow">↗</span></a
        >
      </div>
    </section>
    <section class="statement section-pad">
      <p class="eyebrow">
        {{ i18n.locale() === 'en' ? 'OUR PERSPECTIVE' : 'NUESTRA PERSPECTIVA' }}
      </p>
      <h2>
        {{
          i18n.locale() === 'en'
            ? 'Great work can come from anywhere.'
            : 'Las grandes ideas pueden venir de cualquier lugar.'
        }}
        <span>{{
          i18n.locale() === 'en' ? 'Ours starts here.' : 'Las nuestras empiezan aquí.'
        }}</span>
      </h2>
      <a class="text-link" routerLink="/about"
        >{{ i18n.locale() === 'en' ? 'Our story' : 'Nuestra historia' }} ↗</a
      >
    </section>
    <section class="cta section-pad">
      <p class="eyebrow">
        {{ i18n.locale() === 'en' ? 'HAVE SOMETHING IN MIND?' : '¿TIENES ALGO EN MENTE?' }}
      </p>
      <h2>{{ i18n.locale() === 'en' ? 'Let’s make it real.' : 'Hagámoslo realidad.' }}</h2>
      <a class="button" routerLink="/contact">{{ i18n.t('contact') }} ↗</a>
    </section>
  `,
})
export class Home {
  readonly i18n = inject(I18nService);
}

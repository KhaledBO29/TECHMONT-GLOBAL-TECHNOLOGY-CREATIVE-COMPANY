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
    <section class="pillars section-pad" aria-labelledby="pillars-title">
      <div class="section-heading">
        <p class="eyebrow">
          {{
            i18n.locale() === 'en' ? 'THREE CONNECTED DISCIPLINES' : 'TRES DISCIPLINAS CONECTADAS'
          }}
        </p>
        <h2 id="pillars-title">
          {{
            i18n.locale() === 'en'
              ? 'One vision, three ways to make it real.'
              : 'Una visión, tres formas de hacerla realidad.'
          }}
        </h2>
      </div>
      <div class="pillar-grid">
        @for (pillar of pillars; track pillar.number) {
          <a class="pillar-card" [routerLink]="pillar.route">
            <span class="service-number">{{ pillar.number }} / 03</span>
            <span class="pillar-mark" aria-hidden="true">{{ pillar.mark }}</span>
            <h3>{{ i18n.locale() === 'en' ? pillar.title[0] : pillar.title[1] }}</h3>
            <p>{{ i18n.locale() === 'en' ? pillar.copy[0] : pillar.copy[1] }}</p>
            <span class="card-arrow" aria-hidden="true">↗</span>
          </a>
        }
      </div>
    </section>
    <section class="selected-work section-pad" aria-labelledby="work-title">
      <div class="work-heading">
        <div class="section-heading">
          <p class="eyebrow">
            {{ i18n.locale() === 'en' ? 'SELECTED WORK' : 'PROYECTOS SELECCIONADOS' }}
          </p>
          <h2 id="work-title">
            {{ i18n.locale() === 'en' ? 'Engineering in action.' : 'Ingeniería en acción.' }}
          </h2>
        </div>
        <a class="text-link" routerLink="/projects"
          >{{ i18n.locale() === 'en' ? 'Explore projects' : 'Explorar proyectos' }} ↗</a
        >
      </div>
      <div class="work-grid">
        @for (project of projects; track project.name) {
          <article class="work-card">
            <span class="service-number">{{
              project.category[i18n.locale() === 'en' ? 0 : 1]
            }}</span>
            <h3>{{ project.name }}</h3>
            <p>{{ i18n.locale() === 'en' ? project.copy[0] : project.copy[1] }}</p>
          </article>
        }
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
  readonly pillars = [
    {
      number: '01',
      mark: '⌘',
      route: '/engineering',
      title: ['Software engineering & full stack', 'Ingeniería de software & full stack'],
      copy: [
        'Software architecture, applications and digital products designed around real needs.',
        'Arquitectura de software, aplicaciones y productos digitales diseñados para necesidades reales.',
      ],
    },
    {
      number: '02',
      mark: '✳',
      route: '/creative',
      title: ['Design, UI/UX & branding', 'Diseño, UI/UX & branding'],
      copy: [
        'Identity systems and digital experiences shaped by strategy and art direction.',
        'Sistemas de identidad y experiencias digitales guiados por estrategia y dirección de arte.',
      ],
    },
    {
      number: '03',
      mark: '◉',
      route: '/studios',
      title: ['Photography & audiovisual', 'Fotografía & producción audiovisual'],
      copy: [
        'Commercial photography and moving image produced with a clear point of view.',
        'Fotografía comercial e imagen en movimiento producidas con una mirada clara.',
      ],
    },
  ];
  readonly projects = [
    {
      name: 'ORVIA',
      category: ['Enterprise software', 'Software empresarial'],
      copy: [
        'A modular business operations and accounting platform for the corporate and construction sectors.',
        'Plataforma modular de gestión operativa y contable para los sectores corporativo y de construcción.',
      ],
    },
    {
      name: 'MOISAICE JM',
      category: ['3D commerce', 'Comercio 3D'],
      copy: [
        'A luxury jewelry commerce concept combining interactive 3D, virtual try-on and multi-currency quoting.',
        'Propuesta de comercio de joyería de lujo con 3D interactivo, prueba virtual y cotización multidivisa.',
      ],
    },
    {
      name: 'BEMONT',
      category: ['Brand & commerce', 'Marca & comercio'],
      copy: [
        'A streetwear brand ecosystem connecting identity, product, e-commerce and audiovisual production.',
        'Ecosistema streetwear que conecta identidad, producto, e-commerce y producción audiovisual.',
      ],
    },
    {
      name: 'CREMA CREW',
      category: ['Interactive retail', 'Retail interactivo'],
      copy: [
        'An interactive fashion commerce experience with virtual try-on and a 2D avatar room.',
        'Experiencia de comercio de moda interactiva con probador virtual y sala de avatar 2D.',
      ],
    },
    {
      name: 'LABIA AI',
      category: ['Product lab · AI', 'Product lab · IA'],
      copy: [
        'A multimodal AI product concept for contextual analysis and tailored recommendations.',
        'Concepto de producto de IA multimodal para análisis contextual y recomendaciones adaptadas.',
      ],
    },
    {
      name: 'PISTAGO',
      category: ['Mobile commerce', 'Comercio móvil'],
      copy: [
        'A mobile ordering and payment experience for nightlife venues.',
        'Experiencia móvil de pedidos y pagos para establecimientos de entretenimiento nocturno.',
      ],
    },
    {
      name: 'FASHIONKH29',
      category: ['Computer vision', 'Visión artificial'],
      copy: [
        'An experimental virtual garment fitting project exploring pose and image processing.',
        'Proyecto experimental de prueba virtual de prendas que explora pose y procesamiento de imágenes.',
      ],
    },
    {
      name: 'GRAFYAPI',
      category: ['3D visualization', 'Visualización 3D'],
      copy: [
        'An interactive 3D visualization project for mathematical functions of two variables.',
        'Proyecto de visualización 3D interactiva para funciones matemáticas de dos variables.',
      ],
    },
    {
      name: 'ZETIPLAN',
      category: ['Scheduling software', 'Software de horarios'],
      copy: [
        'A digital project focused on schedule management and organization.',
        'Proyecto digital enfocado en la gestión y organización de horarios.',
      ],
    },
  ];
}

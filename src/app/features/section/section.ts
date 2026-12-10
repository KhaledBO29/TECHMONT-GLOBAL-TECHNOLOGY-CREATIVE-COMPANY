import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';
type Pair = [string, string];
interface Section {
  index: string;
  title: Pair;
  lead: Pair;
  points: Pair[];
}
const sections: Record<string, Section> = {
  about: {
    index: '01',
    title: [
      'Independent minds. Shared ambition.',
      'Mentes independientes. Una ambición compartida.',
    ],
    lead: [
      'TECHMONT brings engineers, designers and photographers together to build complete digital ecosystems. Rooted in southern Colombia, we create for an international audience.',
      'TECHMONT reúne ingenieros, diseñadores y fotógrafos para crear ecosistemas digitales completos. Con raíces en el sur de Colombia, trabajamos para una audiencia internacional.',
    ],
    points: [
      ['Multidisciplinary by nature', 'Multidisciplinarios por naturaleza'],
      ['Technology with purpose', 'Tecnología con propósito'],
      ['From the South. For the World.', 'Desde el sur. Para el mundo.'],
    ],
  },
  engineering: {
    index: '02',
    title: ['Technology made to move business forward.', 'Tecnología que impulsa negocios.'],
    lead: [
      'We design and build software systems with a clear focus on usability, performance and long term maintainability.',
      'Diseñamos y construimos sistemas de software con enfoque en usabilidad, rendimiento y mantenimiento a largo plazo.',
    ],
    points: [
      ['Software architecture', 'Arquitectura de software'],
      ['Full stack development', 'Desarrollo full stack'],
      ['Digital products', 'Productos digitales'],
    ],
  },
  creative: {
    index: '03',
    title: ['Ideas with a distinct point of view.', 'Ideas con una mirada propia.'],
    lead: [
      'We create identities and digital experiences where visual expression supports a strong strategic foundation.',
      'Creamos identidades y experiencias digitales donde la expresión visual respalda una base estratégica sólida.',
    ],
    points: [
      ['Brand identity', 'Identidad de marca'],
      ['Digital experience', 'Experiencia digital'],
      ['Visual direction', 'Dirección visual'],
    ],
  },
  studios: {
    index: '04',
    title: ['Stories worth seeing.', 'Historias que vale la pena ver.'],
    lead: [
      'Photography and audiovisual production that bring people, products and places into focus.',
      'Fotografía y producción audiovisual que ponen en foco a personas, productos y lugares.',
    ],
    points: [
      ['Photography', 'Fotografía'],
      ['Video production', 'Producción de video'],
      ['Content creation', 'Creación de contenido'],
    ],
  },
  labs: {
    index: '05',
    title: ['Room to experiment.', 'Espacio para experimentar.'],
    lead: [
      'Our exploration space for emerging technologies, new formats and ideas with potential.',
      'Nuestro espacio de exploración para tecnologías emergentes, nuevos formatos e ideas con potencial.',
    ],
    points: [
      ['Prototyping', 'Prototipado'],
      ['Research', 'Investigación'],
      ['Emerging technology', 'Tecnología emergente'],
    ],
  },
  projects: {
    index: '06',
    title: ['Work in progress.', 'Trabajo en desarrollo.'],
    lead: [
      'We are preparing selected case studies. Get in touch to discuss relevant experience and collaboration opportunities.',
      'Estamos preparando casos de estudio seleccionados. Contáctanos para conocer nuestra experiencia y oportunidades de colaboración.',
    ],
    points: [['Selected work coming soon', 'Próximamente: trabajos seleccionados']],
  },
  team: {
    index: '07',
    title: ['A team shaped by many disciplines.', 'Un equipo de múltiples disciplinas.'],
    lead: [
      'Our collective combines technical rigor, creative curiosity and a shared commitment to meaningful work.',
      'Nuestro colectivo combina rigor técnico, curiosidad creativa y compromiso con el trabajo significativo.',
    ],
    points: [
      ['Engineering', 'Ingeniería'],
      ['Design', 'Diseño'],
      ['Image making', 'Creación visual'],
    ],
  },
  insights: {
    index: '08',
    title: ['Thinking out loud.', 'Ideas en voz alta.'],
    lead: [
      'Perspectives on technology, design and building from southern Colombia. Editorial content is coming soon.',
      'Perspectivas sobre tecnología, diseño y creación desde el sur de Colombia. El contenido editorial llegará pronto.',
    ],
    points: [['Editorial coming soon', 'Próximamente: contenido editorial']],
  },
  careers: {
    index: '09',
    title: ['Build with us.', 'Construye con nosotros.'],
    lead: [
      'We welcome thoughtful collaborators across engineering, design and visual production. There are no published openings at this time.',
      'Nos interesan colaboradores en ingeniería, diseño y producción visual. No hay vacantes publicadas en este momento.',
    ],
    points: [
      [
        'Share your interest through our contact page',
        'Comparte tu interés en nuestra página de contacto',
      ],
    ],
  },
};
@Component({
  imports: [RouterLink],
  template: `<section class="inner-hero section-pad">
      <p class="eyebrow">TECHMONT / {{ section.index }}</p>
      <h1>{{ section.title[lang] }}</h1>
      <p class="inner-lead">{{ section.lead[lang] }}</p>
    </section>
    <section class="section-details section-pad">
      <div>
        <p class="eyebrow">{{ lang === 0 ? 'OUR FOCUS' : 'NUESTRO ENFOQUE' }}</p>
        <h2>{{ lang === 0 ? 'The details matter.' : 'Los detalles importan.' }}</h2>
      </div>
      <ul>
        @for (point of section.points; track point[0]) {
          <li><span>↗</span>{{ point[lang] }}</li>
        }
      </ul>
    </section>
    <section class="cta section-pad">
      <p class="eyebrow">{{ lang === 0 ? 'LET’S COLLABORATE' : 'COLABOREMOS' }}</p>
      <h2>{{ lang === 0 ? 'Start a conversation.' : 'Iniciemos una conversación.' }}</h2>
      <a class="button" routerLink="/contact">{{ i18n.t('contact') }} ↗</a>
    </section>`,
})
export class SectionPage {
  readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);
  get section(): Section {
    return sections[this.route.snapshot.data['section'] as string] ?? sections['about'];
  }
  get lang(): 0 | 1 {
    return this.i18n.locale() === 'en' ? 0 : 1;
  }
}

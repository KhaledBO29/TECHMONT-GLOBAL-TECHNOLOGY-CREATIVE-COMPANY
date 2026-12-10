import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  template: `<section class="inner-hero contact-hero section-pad">
      <p class="eyebrow">TECHMONT / CONTACT</p>
      <h1>
        {{
          i18n.locale() === 'en'
            ? 'Let’s make something remarkable.'
            : 'Hagamos algo extraordinario.'
        }}
      </h1>
      <p class="inner-lead">
        {{
          i18n.locale() === 'en'
            ? 'Tell us what you are building. We will get back to you as soon as we can.'
            : 'Cuéntanos qué estás construyendo. Te responderemos tan pronto como podamos.'
        }}
      </p>
    </section>
    <section class="contact-area section-pad">
      <div>
        <p class="eyebrow">{{ i18n.locale() === 'en' ? 'START HERE' : 'EMPIEZA AQUÍ' }}</p>
        <h2>
          {{
            i18n.locale() === 'en'
              ? 'A good conversation is the beginning.'
              : 'Todo empieza con una buena conversación.'
          }}
        </h2>
        <p>From the South. For the World.</p>
        <a routerLink="/about" class="text-link"
          >{{ i18n.locale() === 'en' ? 'More about us' : 'Conócenos' }} ↗</a
        >
      </div>
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <label
          >{{ i18n.locale() === 'en' ? 'Your name' : 'Tu nombre'
          }}<input formControlName="name" autocomplete="name" maxlength="100" required /></label
        ><label
          >{{ i18n.locale() === 'en' ? 'Email address' : 'Correo electrónico'
          }}<input
            formControlName="email"
            type="email"
            autocomplete="email"
            maxlength="254"
            required /></label
        ><label
          >{{ i18n.locale() === 'en' ? 'How can we help?' : '¿Cómo podemos ayudarte?'
          }}<textarea
            formControlName="message"
            rows="6"
            maxlength="4000"
            required
          ></textarea></label
        ><input
          class="honeypot"
          formControlName="website"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        /><button class="button" type="submit" [disabled]="sending()">
          {{
            sending()
              ? i18n.locale() === 'en'
                ? 'Sending…'
                : 'Enviando…'
              : i18n.locale() === 'en'
                ? 'Send message ↗'
                : 'Enviar mensaje ↗'
          }}
        </button>
        @if (status()) {
          <p class="form-status" role="status">{{ status() }}</p>
        }
      </form>
    </section>`,
})
export class Contact {
  readonly i18n = inject(I18nService);
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  readonly sending = signal(false);
  readonly status = signal('');
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    website: [''],
  });
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set(
        this.i18n.locale() === 'en'
          ? 'Please complete all fields with valid information.'
          : 'Completa todos los campos con información válida.',
      );
      return;
    }
    this.sending.set(true);
    this.http.post('/api/contact', this.form.getRawValue()).subscribe({
      next: () => {
        this.sending.set(false);
        this.form.reset();
        this.status.set(
          this.i18n.locale() === 'en'
            ? 'Thanks. Your message was sent.'
            : 'Gracias. Tu mensaje fue enviado.',
        );
      },
      error: () => {
        this.sending.set(false);
        this.status.set(
          this.i18n.locale() === 'en'
            ? 'We could not send your message. Please try again later.'
            : 'No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde.',
        );
      },
    });
  }
}

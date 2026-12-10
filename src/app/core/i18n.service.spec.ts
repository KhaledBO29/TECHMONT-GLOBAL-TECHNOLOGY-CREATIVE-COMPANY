import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';
describe('I18nService', () => {
  it('switches navigation labels between English and Spanish', () => {
    const service = TestBed.inject(I18nService);
    expect(service.t('home')).toBe('Home');
    service.toggle();
    expect(service.t('home')).toBe('Inicio');
    service.toggle();
    expect(service.t('home')).toBe('Home');
  });
});

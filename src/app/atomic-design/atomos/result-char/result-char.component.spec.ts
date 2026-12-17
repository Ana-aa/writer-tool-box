import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultCharComponent } from './result-char.component';

describe('ResultCharComponent', () => {
  let component: ResultCharComponent;
  let fixture: ComponentFixture<ResultCharComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultCharComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultCharComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default limit of 0', () => {
    expect(component.limit()).toBe(0);
  });

  it('should have default value of empty string', () => {
    expect(component.value()).toBe('');
  });

  it('should display an OK status when the limit is 0 or negative', () => {
    fixture.componentRef.setInput('limit', -5);
    fixture.componentRef.setInput('value', 'Olá, Ana');
    fixture.detectChanges();

    const span: HTMLElement = fixture.nativeElement.querySelector('.result-char__result-count');

    expect(span.textContent?.trim()).toBe('8 / 0');
    expect(span.classList.contains('result-char__result-count--ok')).toBe(true);
  });

  it('should display an OK status when the 80% threshold is not reached', () => {
    fixture.componentRef.setInput('limit', 10);
    fixture.componentRef.setInput('value', 'Olá Ana');
    fixture.detectChanges();

    const span: HTMLElement = fixture.nativeElement.querySelector('.result-char__result-count');

    expect(span.textContent?.trim()).toBe('7 / 10');
    expect(span.classList.contains('result-char__result-count--warning')).toBe(false);
    expect(span.classList.contains('result-char__result-count--ok')).toBe(true);
  });

  it('should display a WARNING status when the 80% threshold is reached', () => {
    fixture.componentRef.setInput('limit', 30);
    fixture.componentRef.setInput('value', 'Olá, Ana! Tudo bem com você?');
    fixture.detectChanges();

    const span: HTMLElement = fixture.nativeElement.querySelector('.result-char__result-count');

    expect(span.textContent?.trim()).toBe('28 / 30');
    expect(span.classList.contains('result-char__result-count--warning')).toBe(true);
    expect(span.classList.contains('result-char__result-count--ok')).toBe(false);
  });

  it('should display a DANGER status when the limit is exceeded', () => {
    fixture.componentRef.setInput('limit', 30);
    fixture.componentRef.setInput('value', 'Olá, Ana! Tudo bem com você, minha querida?');
    fixture.detectChanges();

    const span: HTMLElement = fixture.nativeElement.querySelector('.result-char__result-count');

    expect(span.textContent?.trim()).toBe('43 / 30');
    expect(span.classList.contains('result-char__result-count--danger')).toBe(true);
    expect(span.classList.contains('result-char__result-count--warning')).toBe(false);
    expect(span.classList.contains('result-char__result-count--ok')).toBe(false);
  });
});

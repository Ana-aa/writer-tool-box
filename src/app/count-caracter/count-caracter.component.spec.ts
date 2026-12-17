import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountCaracterComponent } from './count-caracter.component';

describe('CountCaracterComponent', () => {
  let component: CountCaracterComponent;
  let fixture: ComponentFixture<CountCaracterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountCaracterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CountCaracterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

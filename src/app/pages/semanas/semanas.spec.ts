import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Semanas } from './semanas';

describe('Semanas', () => {
  let component: Semanas;
  let fixture: ComponentFixture<Semanas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Semanas],
    }).compileComponents();

    fixture = TestBed.createComponent(Semanas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

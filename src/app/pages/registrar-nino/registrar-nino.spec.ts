import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarNino } from './registrar-nino';

describe('RegistrarNino', () => {
  let component: RegistrarNino;
  let fixture: ComponentFixture<RegistrarNino>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarNino],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarNino);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

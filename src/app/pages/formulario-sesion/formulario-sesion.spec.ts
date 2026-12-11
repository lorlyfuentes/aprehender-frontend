import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioSesion } from './formulario-sesion';

describe('FormularioSesion', () => {
  let component: FormularioSesion;
  let fixture: ComponentFixture<FormularioSesion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioSesion],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioSesion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

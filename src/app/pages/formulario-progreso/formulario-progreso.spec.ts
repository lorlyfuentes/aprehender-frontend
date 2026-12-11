import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioProgreso } from './formulario-progreso';

describe('FormularioProgreso', () => {
  let component: FormularioProgreso;
  let fixture: ComponentFixture<FormularioProgreso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioProgreso],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioProgreso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

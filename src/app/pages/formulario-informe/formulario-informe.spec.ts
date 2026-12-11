import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioInforme } from './formulario-informe';

describe('FormularioInforme', () => {
  let component: FormularioInforme;
  let fixture: ComponentFixture<FormularioInforme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioInforme],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioInforme);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

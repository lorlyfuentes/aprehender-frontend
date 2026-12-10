import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoOpciones } from './juego-opciones';

describe('JuegoOpciones', () => {
  let component: JuegoOpciones;
  let fixture: ComponentFixture<JuegoOpciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoOpciones],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoOpciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

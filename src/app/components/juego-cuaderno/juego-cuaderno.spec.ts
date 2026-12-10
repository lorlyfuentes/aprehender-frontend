import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoCuaderno } from './juego-cuaderno';

describe('JuegoCuaderno', () => {
  let component: JuegoCuaderno;
  let fixture: ComponentFixture<JuegoCuaderno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoCuaderno],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoCuaderno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

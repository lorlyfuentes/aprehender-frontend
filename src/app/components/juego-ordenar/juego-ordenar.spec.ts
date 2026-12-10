import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoOrdenar } from './juego-ordenar';

describe('JuegoOrdenar', () => {
  let component: JuegoOrdenar;
  let fixture: ComponentFixture<JuegoOrdenar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoOrdenar],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoOrdenar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

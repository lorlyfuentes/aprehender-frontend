import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoArmar } from './juego-armar';

describe('JuegoArmar', () => {
  let component: JuegoArmar;
  let fixture: ComponentFixture<JuegoArmar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoArmar],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoArmar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

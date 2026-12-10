import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JuegoGrid } from './juego-grid';

describe('JuegoGrid', () => {
  let component: JuegoGrid;
  let fixture: ComponentFixture<JuegoGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuegoGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(JuegoGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

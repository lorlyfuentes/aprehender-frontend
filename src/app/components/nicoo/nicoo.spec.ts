import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nicoo } from './nicoo';

describe('Nicoo', () => {
  let component: Nicoo;
  let fixture: ComponentFixture<Nicoo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nicoo],
    }).compileComponents();

    fixture = TestBed.createComponent(Nicoo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

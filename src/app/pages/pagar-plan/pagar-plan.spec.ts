import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PagarPlan } from './pagar-plan';

describe('PagarPlan', () => {
  let component: PagarPlan;
  let fixture: ComponentFixture<PagarPlan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagarPlan],
    }).compileComponents();

    fixture = TestBed.createComponent(PagarPlan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

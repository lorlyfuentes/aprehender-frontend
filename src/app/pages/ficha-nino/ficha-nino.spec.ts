import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FichaNino } from './ficha-nino';

describe('FichaNino', () => {
  let component: FichaNino;
  let fixture: ComponentFixture<FichaNino>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaNino],
    }).compileComponents();

    fixture = TestBed.createComponent(FichaNino);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

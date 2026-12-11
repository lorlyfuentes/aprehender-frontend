import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VerInforme } from './ver-informe';

describe('VerInforme', () => {
  let component: VerInforme;
  let fixture: ComponentFixture<VerInforme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerInforme],
    }).compileComponents();

    fixture = TestBed.createComponent(VerInforme);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

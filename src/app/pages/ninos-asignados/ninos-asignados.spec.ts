import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NinosAsignados } from './ninos-asignados';

describe('NinosAsignados', () => {
  let component: NinosAsignados;
  let fixture: ComponentFixture<NinosAsignados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NinosAsignados],
    }).compileComponents();

    fixture = TestBed.createComponent(NinosAsignados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MisInformes } from './mis-informes';

describe('MisInformes', () => {
  let component: MisInformes;
  let fixture: ComponentFixture<MisInformes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisInformes],
    }).compileComponents();

    fixture = TestBed.createComponent(MisInformes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuProfesional } from './menu-profesional';

describe('MenuProfesional', () => {
  let component: MenuProfesional;
  let fixture: ComponentFixture<MenuProfesional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuProfesional],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuProfesional);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

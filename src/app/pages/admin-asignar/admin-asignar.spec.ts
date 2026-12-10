import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminAsignar } from './admin-asignar';

describe('AdminAsignar', () => {
  let component: AdminAsignar;
  let fixture: ComponentFixture<AdminAsignar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAsignar],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAsignar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

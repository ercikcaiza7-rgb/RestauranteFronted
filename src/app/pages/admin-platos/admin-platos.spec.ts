import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminPlatos } from './admin-platos';

describe('AdminPlatos', () => {
  let component: AdminPlatos;
  let fixture: ComponentFixture<AdminPlatos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPlatos],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPlatos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

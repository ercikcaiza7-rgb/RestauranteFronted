import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { CartaP } from './carta-p';

describe('CartaP', () => {
  let component: CartaP;
  let fixture: ComponentFixture<CartaP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartaP],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartaP);
    component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('http://restauranteitqnet.runasp.net/platos').flush([]);
    http.expectOne('http://restauranteitqnet.runasp.net/categorias').flush([]);
    await fixture.whenStable();
    http.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

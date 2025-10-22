import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventarioTienda } from './inventario-tienda';

describe('InventarioTienda', () => {
  let component: InventarioTienda;
  let fixture: ComponentFixture<InventarioTienda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventarioTienda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventarioTienda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

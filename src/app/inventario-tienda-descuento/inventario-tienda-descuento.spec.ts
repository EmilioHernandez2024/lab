import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventarioTiendaDescuento } from './inventario-tienda-descuento';

describe('InventarioTiendaDescuento', () => {
  let component: InventarioTiendaDescuento;
  let fixture: ComponentFixture<InventarioTiendaDescuento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventarioTiendaDescuento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventarioTiendaDescuento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { Component } from '@angular/core';
import { CalculadoraImpuestosService } from './calculadora-impuesto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-inventario-tienda',
  imports: [CommonModule,FormsModule],
  templateUrl: './inventario-tienda.html',
  styleUrl: './inventario-tienda.css'
})
export class InventarioTienda {
 titulo = "LABORATORIO";nombre = '';
  precioBase!: number;
  categoria = '';
  productos: any[] = [];
  editIndex: number | null = null;

  constructor(private calculadora: CalculadoraImpuestosService) {}

  registrarProducto() {
    const resultado = this.calculadora.calcularIVA(this.precioBase, this.categoria);

    const producto = {
      nombre: this.nombre,
      precioBase: this.precioBase,
      categoria: this.categoria,
      iva: resultado.iva,
      total: resultado.total
    }; 
    this.productos.push(producto);

    alert(
      `Detalle del Producto\n` +
      `Nombre: ${this.nombre}\n` +
      `Categoría: ${this.categoria}\n` +
      `Precio Base: $${this.precioBase}\n\n` +
      `Tasa de IVA: ${resultado.tasa}\n` +
      `Monto IVA: $${resultado.iva.toFixed(2)}\n` +
      `Precio Final: $${resultado.total.toFixed(2)}`
    );
  }
}
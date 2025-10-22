import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CalculadoraImpuestosService } from './CalculadoraImpuestosService';


@Component({
  selector: 'app-inventario-tienda-descuento',
  imports: [CommonModule,FormsModule],
  templateUrl: './inventario-tienda-descuento.html',
  styleUrl: './inventario-tienda-descuento.css'
})
export class InventarioTiendaDescuento { 
   titulo = "LABORATORIO";nombres = '';
  
  nombre = '';
  precioBase!: number;
  categoria = '';
  productos: any[] = [];
  editIndex: number | null = null;

  constructor(private calculadora: CalculadoraImpuestosService) {}

  registrar() {
    const resultado = this.calculadora.calcularIVA(this.precioBase, this.categoria);

    const nuevo = {
      nombre: this.nombre,
      precioBase: this.precioBase,
      categoria: this.categoria,
      iva: resultado.iva,
      total: resultado.total
    };

    if (this.editIndex !== null) {
      this.productos[this.editIndex] = nuevo;
      this.editIndex = null;
    } else {
      this.productos.push(nuevo);
    }

    this.limpiarFormulario();
  }

  eliminar(index: number) {
    this.productos.splice(index, 1);
  }

  editar(index: number) {
    const p = this.productos[index];
    this.nombre = p.nombre;
    this.precioBase = p.precioBase;
    this.categoria = p.categoria;
    this.editIndex = index;
  }

  limpiarFormulario() {
    this.nombre = '';
    this.precioBase = 0;
    this.categoria = '';
  }
}

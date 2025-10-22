import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalculadoraImpuestosService } from './calculadora-impuestos.service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InventarioTienda } from './inventario-tienda/inventario-tienda';
import { InventarioTiendaDescuento } from './inventario-tienda-descuento/inventario-tienda-descuento';





@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule,InventarioTienda,RouterOutlet,InventarioTiendaDescuento],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {  
  resultadoCalculo: any = null; 
  titulo = "LABORATORIO";
  protected readonly title = signal('lab');



  categorias: string[] = ['Electrónica', 'Alimentos', 'Libros'];
  producto = {
    nombre: '', 
      precioBase: 0,
    categoria: this.categorias[0] 
  };
    
  constructor(private calculadoraImpuestosService: CalculadoraImpuestosService) { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm): void { 
    
    const nombre = this.producto.nombre;
    const precioBase = this.producto.precioBase;
    const categoria = this.producto.categoria;
    const resultados = this.calculadoraImpuestosService.calcularImpuestos(precioBase, categoria);

    const mensaje = `
      Detalle del Producto 
      Nombre del Producto: ${nombre} 
      Categoría Aplicada: ${categoria} 
      Precio Base: $${precioBase.toFixed(2)} 
      Tasa de IVA Aplicada: ${resultados.tasaIVA.toFixed(0)}% 
      Monto Total del IVA: $${resultados.montoIVA.toFixed(2)} 
      Precio Final (Total a Pagar): $${resultados.precioFinal.toFixed(2)} 
    `;
    alert(mensaje);
    }
  }


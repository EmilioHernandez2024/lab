import { Component } from '@angular/core';
import { CalculadoraNotasService } from './notas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notas-estudiantes',
  imports: [FormsModule,CommonModule],
  templateUrl: './notas-estudiantes.html',
  styleUrl: './notas-estudiantes.css'
})
export class NotasEstudiantes {

nombre = '';
  n1!: number;
  n2!: number;
  n3!: number;
  estudiantes: any[] = [];
  editIndex: number | null = null;

  constructor(private notasService: CalculadoraNotasService) {}

  registrar() {
    const res = this.notasService.calcularPromedio(this.n1, this.n2, this.n3);
    const estudiante = { nombre: this.nombre, n1: this.n1, n2: this.n2, n3: this.n3, promedio: res.promedio, estado: res.estado };

    if (this.editIndex !== null) {
      this.estudiantes[this.editIndex] = estudiante;
      this.editIndex = null;
    } else {
      this.estudiantes.push(estudiante);
    }

    this.limpiar();
  }

  limpiar() {
    this.nombre = '';
    this.n1 = this.n2 = this.n3 = 0;
  }

  eliminar(i: number) {
    this.estudiantes.splice(i, 1);
  }

  editar(i: number) {
    const e = this.estudiantes[i];
    this.nombre = e.nombre;
    this.n1 = e.n1; this.n2 = e.n2; this.n3 = e.n3;
    this.editIndex = i;
  }
}

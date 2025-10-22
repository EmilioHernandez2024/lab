import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculadoraNotasService {      

    calcularPromedio(n1: number, n2: number, n3: number) { 
    const promedio = (n1 + n2 + n3) / 3;
    const estado = promedio >= 6 ? 'Aprobado' : 'Reprobado';
    return { promedio, estado };
        
    }
}
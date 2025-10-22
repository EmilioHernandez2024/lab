import { Injectable } from '@angular/core';

@Injectable({
providedIn: 'root'
})
export class CalculadoraImpuestosService {

  constructor() { }


  calcularImpuestos(precioBase: number, categoria: string): { tasaIVA: number, montoIVA: number, precioFinal: number } {
    
    let tasaIVA = 0; 

switch (categoria) {

  case 'Electronica':
    tasaIVA = 0.13; 
    break;
  case 'Alimentos':
    tasaIVA = 0.05; 
    break;
  case 'Libros':
    tasaIVA = 0.00; 
    break;
  default:
    tasaIVA = 0.00;
}

    const montoIVA = precioBase * tasaIVA;
    const precioFinal = precioBase + montoIVA;

    return {
      tasaIVA: tasaIVA * 100, 
      montoIVA: montoIVA,
      precioFinal: precioFinal
    };
  }
}
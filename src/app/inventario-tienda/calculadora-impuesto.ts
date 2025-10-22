import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculadoraImpuestosService {

  calcularIVA(
    precioBase: number, 
    categoria: string): any 
    
    {
    let tasa = 0;

    switch (categoria) {
      case 'Electrónica': tasa = 0.13; break;
      case 'Alimentos': tasa = 0.05; break;
      case 'Libros': tasa = 0; break;
    }

    const iva = precioBase * tasa;
    const total = precioBase + iva;

    return {
      tasa: tasa * 100 + '%',
      iva,
      total
    };
  }
}

import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';

/**
 * 1 · Maqueta estática de un informe de ventas.
 * No hay datos reales: solo se dibuja la ESTRUCTURA
 * (cabecera, cuerpo con agrupaciones, pie y paginación).
 */
@Component({
  selector: 'app-maqueta-informe',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, MatChipsModule, MatTableModule],
  templateUrl: './maqueta-informe.component.html',
  styleUrl: './maqueta-informe.component.css'
})
export class MaquetaInformeComponent {
  /** Columnas mostradas en la maqueta del informe. */
  readonly columnas = ['numero', 'fecha', 'producto', 'cantidad', 'importe'];
  /** Datos ficticios agrupados bajo el nombre Ana. */
  readonly ventasAna = [
    { numero: 1, fecha: '12/01/2026', producto: 'Portátil 15"', cantidad: 1, importe: '799,90 €' },
    { numero: 4, fecha: '10/02/2026', producto: 'Auriculares', cantidad: 1, importe: '45,50 €' }
  ];
  /** Datos ficticios agrupados bajo el nombre Luis. */
  readonly ventasLuis = [
    { numero: 2, fecha: '15/01/2026', producto: 'Ratón inalámbrico', cantidad: 3, importe: '59,85 €' }
  ];

  /**
   * Abre el cuadro de impresión del navegador.
   *
   * @remarks
   * El contenido que se imprime depende de los estilos de impresión activos.
   */
  imprimir() { window.print(); }
}

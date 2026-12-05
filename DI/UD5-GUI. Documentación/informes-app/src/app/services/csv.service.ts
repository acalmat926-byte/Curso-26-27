import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import * as Papa from 'papaparse';
import { VentaCsv } from '../models/models';

/**
 * Carga y transforma el archivo CSV de ventas en objetos utilizables.
 */
@Injectable({ providedIn: 'root' })
export class CsvService {
  /** Cliente HTTP utilizado para descargar el archivo CSV. */
  private http = inject(HttpClient);

  /**
   * Solicita el CSV de ventas y convierte cada fila en una entrada tipada.
   *
   * @returns Observable con las ventas obtenidas del archivo CSV.
   */
  getVentas(): Observable<VentaCsv[]> {
    // El CSV está en public/data/ventas.csv y se sirve como archivo estático
    return this.http.get('data/ventas.csv', { responseType: 'text' }).
      //Con pipe se transformar el texto obtenido
      pipe(
        // Papa.parse() convierte el CSV en un array de objetos VentaCsv
        map(texto =>
          Papa.parse<VentaCsv>(texto, {
            header: true,          // la 1ª fila son los nombres de columna
            dynamicTyping: true,   // convierte "12" en número
            skipEmptyLines: true
          }).data
        )
      );
  }
}

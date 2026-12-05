import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, Pedido, Producto } from '../models/models';

/**
 * Accede a los recursos de clientes, productos y pedidos expuestos por
 * json-server.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  /** Cliente HTTP utilizado para realizar las solicitudes. */
  private http = inject(HttpClient);
  /** Dirección base del servicio JSON. */
  private readonly url = 'http://localhost:3000';

  /**
   * Obtiene el listado completo de clientes.
   *
   * @returns Observable con los clientes disponibles.
   */
  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.url}/clientes`);
  }

  /**
   * Obtiene el listado completo de productos.
   *
   * @returns Observable con los productos disponibles.
   */
  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/productos`);
  }

  /**
   * Obtiene los pedidos ampliados con sus datos de cliente y producto.
   *
   * @returns Observable con los pedidos y sus relaciones expandidas.
   */
  getPedidos(): Observable<Pedido[]> {
    // _expand incrusta el cliente y el producto dentro de cada pedido
    return this.http.get<Pedido[]>(`${this.url}/pedidos?_expand=cliente&_expand=producto`);
  }
}

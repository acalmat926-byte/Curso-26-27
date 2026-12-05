import { AfterViewInit, Component, ViewChild, effect, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { ApiService } from '../../services/api.service';
import { Pedido } from '../../models/models';
import { toSignal } from '@angular/core/rxjs-interop';

/**
 *  3 · Informe tabular.
 * Estructura generada con:  ng generate @angular/material:table informe-pedidos
 * y MODIFICADA para usar la API real en lugar de datos de ejemplo.
 */
@Component({
  selector: 'app-informe-pedidos',
  standalone: true,
  imports: [DatePipe, MatTableModule, MatPaginatorModule, MatSortModule, MatCardModule],
  templateUrl: './informe-pedidos.component.html',
  styleUrl: './informe-pedidos.component.css'
})
export class InformePedidosComponent implements AfterViewInit {
  /** Servicio utilizado para obtener los pedidos. */
  private api = inject(ApiService);

  /** Columnas visibles en la tabla de pedidos. */
  displayedColumns = ['id', 'fecha', 'cliente', 'producto', 'cantidad', 'estado'];
  /** Fuente de datos de Angular Material para la tabla. */
  dataSource = new MatTableDataSource<Pedido>([]);

  /** Componente de paginación enlazado a la tabla. */
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  /** Componente de ordenación enlazado a la tabla. */
  @ViewChild(MatSort) sort!: MatSort;

  /** Pedidos obtenidos desde la API. */
  pedidos  = toSignal(this.api.getPedidos(),  { initialValue: [] });

  /** Actualiza la fuente de datos cuando llegan nuevos pedidos. */
  constructor() {
    effect(() => {
      this.dataSource.data = this.pedidos();
    });
  }

  /**
   * Vincula paginador y ordenación después de crear la vista.
   *
   * @remarks
   * También configura el acceso a los nombres de cliente y producto.
   */
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    // Para ordenar por columnas que son objetos anidados
    this.dataSource.sortingDataAccessor = (p, columna) => {
      switch (columna) {
        case 'cliente':  return p.cliente?.nombre ?? '';
        case 'producto': return p.producto?.nombre ?? '';
        default:         return (p as any)[columna];
      }
    };
  }
}

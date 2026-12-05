import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { ApiService } from '../../services/api.service';
import { CsvService } from '../../services/csv.service';

/**
 * Mostrar los datos "en bruto" tal y como llegan
 * desde la API (json-server) y desde el CSV.
 */
@Component({
  selector: 'app-datos-bruto',
  standalone: true,
  imports: [JsonPipe, MatCardModule],
  template: `
    <div class="pagina">
      <h1>Datos en bruto</h1>

      <mat-card>
        <mat-card-header><mat-card-title>GET /clientes ({{ clientes().length }})</mat-card-title></mat-card-header>
        <mat-card-content><pre>{{ clientes() | json }}</pre></mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header><mat-card-title>GET /pedidos?_expand=... ({{ pedidos().length }})</mat-card-title></mat-card-header>
        <mat-card-content><pre>{{ pedidos() | json }}</pre></mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header><mat-card-title>ventas.csv ({{ ventas().length }})</mat-card-title></mat-card-header>
        <mat-card-content><pre>{{ ventas() | json }}</pre></mat-card-content>
      </mat-card>
    </div>
  `,
  
})
export class DatosBrutoComponent {
  /** Servicio utilizado para consultar datos JSON. */
  private api = inject(ApiService);
  /** Servicio utilizado para cargar el archivo CSV. */
  private csv = inject(CsvService);

  /** Clientes recibidos desde json-server. */
  clientes = toSignal(this.api.getClientes(), { initialValue: [] });
  /** Pedidos recibidos con sus relaciones expandidas. */
  pedidos  = toSignal(this.api.getPedidos(),  { initialValue: [] });
  /** Ventas obtenidas del archivo CSV. */
  ventas   = toSignal(this.csv.getVentas(),   { initialValue: [] });
}

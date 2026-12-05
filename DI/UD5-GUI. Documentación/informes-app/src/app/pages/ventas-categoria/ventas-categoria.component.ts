import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { ChartData, ChartEvent, ChartOptions } from 'chart.js';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ApiService } from '../../services/api.service';

/**
 * Muestra las ventas agrupadas por categoría mediante un gráfico de barras.
 */
@Component({
  selector: 'app-ventas-categoria',
  imports: [CurrencyPipe, MatCardModule, BaseChartDirective],
  templateUrl: './ventas-categoria.component.html',
  styleUrl: './ventas-categoria.component.css'
})
export class VentasCategoriaComponent {
  /** Servicio utilizado para obtener los pedidos. */
  private api = inject(ApiService);
  /** Pedidos recibidos desde la API. */
  pedidos = toSignal(this.api.getPedidos(), { initialValue: [] });

  /** Suma las ventas por categoría en un listado ordenado de mayor a menor. */
  ventasPorCategoria = computed(() => {
    const totales = new Map<string, number>();

    for (const pedido of this.pedidos()) {
      if (!pedido.producto) {
        continue;
      }

      const { categoria, precio } = pedido.producto;
      totales.set(categoria, (totales.get(categoria) ?? 0) + precio * pedido.cantidad);
    }

    return Array.from(totales, ([categoria, total]) => ({ categoria, total }))
      .sort((a, b) => b.total - a.total);
  });

    /** Datos transformados a la estructura esperada por Chart.js. */
  datosGrafico = computed<ChartData<'bar'>>(() => {
    const ventas = this.ventasPorCategoria();

    return {
      labels: ventas.map(venta => venta.categoria),
      datasets: [{
        label: 'Venta total',
        data: ventas.map(venta => venta.total),
        backgroundColor: '#3f51b5'
      }]
    };
  });

  /** Categoría seleccionada al pulsar una barra del gráfico. */
  ventaSeleccionada = signal<{ categoria: string; total: number } | null>(null);

  /** Opciones visuales y de formato del gráfico de barras. */
  opcionesGrafico: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        // Simplifica las etiquetas del eje; el tooltip conserva los céntimos.
        ticks: {
          callback: valor => new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0
          }).format(Number(valor))
        }
      }
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: contexto => contexto.parsed.y === null
            ? contexto.dataset.label ?? ''
            : `${contexto.dataset.label}: ${new Intl.NumberFormat('es-ES', {
              style: 'currency',
              currency: 'EUR'
            }).format(contexto.parsed.y)}`
        }
      }
    }
  };

  /**
   * Actualiza la categoría seleccionada según la barra pulsada.
   *
   * @param evento Información del elemento activo enviada por Chart.js.
   */
  alHacerClic(evento: { event?: ChartEvent; active?: object[] }): void {
    const elemento = evento.active?.[0];

    if (!elemento || !('index' in elemento) || typeof elemento.index !== 'number') {
      this.ventaSeleccionada.set(null);
      return;
    }

    this.ventaSeleccionada.set(this.ventasPorCategoria()[elemento.index] ?? null);
  }

}

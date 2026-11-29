import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { ChartData, ChartEvent, ChartOptions } from 'chart.js';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-ventas-categoria',
  imports: [CurrencyPipe, MatCardModule, BaseChartDirective],
  templateUrl: './ventas-categoria.component.html',
  styleUrl: './ventas-categoria.component.css'
})
export class VentasCategoriaComponent {
  private api = inject(ApiService);
  // Convierte los pedidos de la API en una señal para recalcular el informe al recibir datos.
  pedidos = toSignal(this.api.getPedidos(), { initialValue: [] });

  // Suma el precio por unidad multiplicado por la cantidad de cada pedido.
  ventasPorCategoria = computed(() => {
    const totales = new Map<string, number>();

    for (const pedido of this.pedidos()) {
      if (!pedido.producto) {
        continue;
      }

      const { categoria, precio } = pedido.producto;
      totales.set(categoria, (totales.get(categoria) ?? 0) + precio * pedido.cantidad);
    }

    // Ordena de mayor a menor para destacar las categorías con más ventas.
    return Array.from(totales, ([categoria, total]) => ({ categoria, total }))
      .sort((a, b) => b.total - a.total);
  });

  // Prepara las etiquetas y los importes que Chart.js necesita para el gráfico de barras.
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

  ventaSeleccionada = signal<{ categoria: string; total: number } | null>(null);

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

  alHacerClic(evento: { event?: ChartEvent; active?: object[] }): void {
    const elemento = evento.active?.[0];

    if (!elemento || !('index' in elemento) || typeof elemento.index !== 'number') {
      this.ventaSeleccionada.set(null);
      return;
    }

    this.ventaSeleccionada.set(this.ventasPorCategoria()[elemento.index] ?? null);
  }

}

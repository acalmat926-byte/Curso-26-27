# UD4· GUI. Gráficos e Informes.

## Índice

- [1 · Estructura de un informe](#1--estructura-de-un-informe)
  - [1.1 ¿Qué es un informe?](#11-qué-es-un-informe)
  - [1.2 Partes de un informe](#12-partes-de-un-informe)
  - [1.3 Conceptos clave](#13-conceptos-clave)
  - [1.4 Cómo se diseña un informe antes de programarlo](#14-cómo-se-diseña-un-informe-antes-de-programarlo)
- [2 · Fuentes de datos](#2--fuentes-de-datos)
  - [2.1 API REST con `json-server`](#21-api-rest-con-json-server)
  - [2.2 Servicio con `HttpClient`](#22-servicio-con-httpclient)
  - [2.3 Fuente CSV](#23-fuente-csv)
- [3 · Informes básicos con asistentes](#3--informes-básicos-con-asistentes)
  - [3.1 ¿Qué es un asistente (schematic)?](#31-qué-es-un-asistente-schematic)
  - [3.2 Qué archivos genera `table`](#32-qué-archivos-genera-table)
  - [3.3 Anatomía de una tabla de Angular Material](#33-anatomía-de-una-tabla-de-angular-material)
  - [3.5 Pipes de formato](#35-pipes-de-formato)
  - [3.6 Flujo de trabajo con el asistente](#36-flujo-de-trabajo-con-el-asistente)
- [4 · Impresión de informes](#4--impresión-de-informes)
  - [4.1 Abrir el cuadro de impresión con `window.print()`](#41-abrir-el-cuadro-de-impresión-con-windowprint)
  - [4.2 Adaptar el diseño con `@media print`](#42-adaptar-el-diseño-con-media-print)
- [5 · Uso de ng2-charts en Angular](#5-uso-de-ng2-charts-en-angular)
  - [5.1 Instalación](#51-instalación)
  - [5.2 Configuración global](#52-configuración-global)
  - [5.3 Uso en un componente](#53-uso-en-un-componente)
  - [5.4 Tipos de gráfico](#54-tipos-de-gráfico)
  - [5.5 Propiedades (inputs)](#55-propiedades-inputs)
  - [5.6 Ejemplo completo: gráfico de barras con Angular Material](#56-ejemplo-completo-gráfico-de-barras-con-angular-material)
  - [5.7 Eventos](#57-eventos)

---

# 1 · Estructura de un informe

## 1.1 ¿Qué es un informe?

Un **informe** es una presentación **ordenada, resumida y pensada para leerse o imprimir** de datos que normalmente están en una base de datos, una API o un archivo. No es lo mismo que una pantalla de gestión:

| Pantalla de aplicación | Informe |
|---|---|
| Se usa para **hacer** cosas (crear, editar, borrar) | Se usa para **consultar y decidir** |
| Interactiva | Orientada a lectura, exportación e impresión |
| Muestra lo que cabe en pantalla | Tiene páginas, totales y resúmenes |

## 1.2 Partes de un informe

```
┌─────────────────────────────────────────────┐
│ CABECERA DE INFORME  (logo, título, fecha)  │  ← 1 vez, al principio
├─────────────────────────────────────────────┤
│ Filtros aplicados (opcional)                │
├─────────────────────────────────────────────┤
│ CUERPO / DETALLE                            │
│  ┌ Cabecera de grupo: Cliente Ana Ruiz      │
│  │  fila fila fila                          │  ← se repite por registro
│  └ Pie de grupo: Subtotal                   │
│  ┌ Cabecera de grupo: Cliente Luis Pérez    │
│  │  fila                                    │
│  └ Pie de grupo: Subtotal                   │
├─────────────────────────────────────────────┤
│ RESUMEN FINAL (totales generales)           │  ← 1 vez, al final
├─────────────────────────────────────────────┤
│ PIE DE PÁGINA  (Página 1 de 3, fecha)       │  ← se repite en cada página
└─────────────────────────────────────────────┘
```

| Sección | Qué contiene | Cuántas veces aparece |
|---|---|---|
| **Cabecera de informe** | Logo, título, periodo, fecha de generación, autor | Una vez |
| **Cabecera de página** | Título corto, columnas (si se repiten) | En cada página |
| **Cuerpo (detalle)** | Las filas con los datos | Una por registro |
| **Agrupación** | Registros agrupados por un campo (cliente, mes, categoría) | Una por grupo |
| **Pie de grupo** | Subtotales y recuentos del grupo | Una por grupo |
| **Resumen / pie de informe** | Totales generales | Una vez |
| **Pie de página** | Nº de página, confidencialidad, fecha | En cada página |

## 1.3 Conceptos clave

- **Agrupación:** organizar los registros según el valor de un campo. Ejemplo: pedidos agrupados por cliente.
- **Paginación:** dividir el informe en páginas.
- **Valor calculado:** dato que no está en la fuente sino que se calcula (importe = cantidad × precio).
- **Totales, recuentos, medias:** agregaciones sobre las filas. 
- **Filtro:** condición que limita qué filas aparecen. 

## 1.4 Cómo se diseña un informe antes de programarlo

1. **¿Quién lo lee y para qué?** (el gerente quiere ver ventas por cliente)
2. **¿Qué datos necesita?** (cliente, fecha, producto, cantidad, importe)
3. **¿Cómo se agrupan?** (por cliente)
4. **¿Qué totales hacen falta?** (subtotal por cliente, total general)
5. **Boceto en papel o aplicaciones de diseño (Figma)** de la estructura.

---

# 2 · Fuentes de datos

Veremos dos fuentes habituales.

## 2.1 API REST con `json-server`

**`json-server`** convierte un archivo `db.json` en una API REST completa sin programar nada. Se usa para **simular un backend**.

**Paso 1.** Instalar json-server
```bash
npm install --save-dev json-server@0.17.4
```

**Paso 2.** Crear el archivo de base de datos (db.json)

Cada clave principal actuará como un endpoint de la API

**Paso 3.** Configurar el script

Agrega un comando en la sección "scripts" de tu package.json para iniciarlo cómodamente:

```bash
"scripts": {
  "ng": "ng",
  "start": "ng serve",
  "api": "json-server --watch db.json --port 3000"  #configuración de api
}
```

**Paso 4.** - Levantar el servidor

```bash
npm run api        # arranca en http://localhost:3000
```
### Ejemplo


Con este `db.json`:

```json
{
  "clientes":  [ { "id": 1, "nombre": "Ana Ruiz" } ],
  "productos": [ { "id": 1, "nombre": "Portátil", "precio": 799.9 } ],
  "pedidos":   [ { "id": 1, "clienteId": 1, "productoId": 1, "cantidad": 1 } ]
}
```

se obtienen automáticamente estas rutas:

| Petición | Resultado |
|---|---|
| `GET /clientes` | Todos los clientes |
| `GET /clientes/1` | El cliente con id 1 |
| `GET /pedidos?estado=Enviado` | Pedidos filtrados |
| `GET /pedidos?_sort=fecha&_order=desc` | Ordenados |
| `GET /pedidos?_expand=cliente` | Pedidos con el objeto `cliente` incrustado (usa `clienteId`) |

> **Relaciones:** la clave `clienteId` apunta a la colección `clientes`. Con `_expand=cliente` json-server sustituye el id por el objeto completo. Es el equivalente a un `JOIN` de SQL.

Puedes probar la API directamente en el navegador: <http://localhost:3000/pedidos>.

## 2.2 Servicio con `HttpClient`

En Angular, el acceso a datos **no se programa en el componente**, sino en un **servicio** inyectable. Así se puede reutilizar y probar.

**Paso 1.** Activar `HttpClient` en `app.config.ts`:

```ts
provideHttpClient()
```

**Paso 2.** Crear el servicio:

```ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>('http://localhost:3000/clientes');
  }
}
```

**Paso 3.** Usarlo en un componente:

```ts
export class DatosBrutoComponent {
  private api = inject(ApiService);
  clientes = toSignal(this.api.getClientes(), { initialValue: [] });
}
```

```html
<pre>{{ clientes() | json }}</pre>
```

### Conceptos que hay que entender

| Concepto | Explicación |
|---|---|
| **Observable** | Representa datos que llegarán **más tarde** (la respuesta HTTP es asíncrona). Hasta que alguien se suscribe, no se hace la petición. 
| **`toSignal()`** | Convierte un Observable en una *signal*; en la plantilla se lee como `clientes()`. Evita suscribirse a mano. |
| **Interfaz (`interface`)** | Define la forma de los datos (`Cliente`, `Pedido`). TypeScript avisa si te equivocas de campo. |
| **`inject()`** | Pide a Angular una instancia de un servicio. |
| **`json` pipe** | Muestra un objeto como texto JSON. Ideal para **depurar**. |

## 2.3 Fuente CSV

El **CSV** (*Comma-Separated Values*) es un texto plano con una fila por registro y valores separados por comas. Es el formato más común para intercambiar datos (Excel, bancos, ERPs).

```csv
fecha,vendedor,categoria,unidades,importe
2026-01-10,Carlos,Informática,3,2399.70
2026-01-24,Lucía,Periféricos,12,239.40
```

El archivo está en `public/data/ventas.csv`. Todo lo que está en `public/` se publica tal cual, así que Angular puede pedirlo con `HttpClient`:

```ts
this.http.get('data/ventas.csv', { responseType: 'text' })
```

> `responseType: 'text'` es obligatorio: por defecto `HttpClient` espera JSON y fallaría.

### Interpretar el CSV con PapaParse

**PapaParse** es una librería que convierte el texto CSV en un array de objetos.

```bash
npm install papaparse
npm install -D @types/papaparse
```

```ts
import * as Papa from 'papaparse';

const resultado = Papa.parse<VentaCsv>(texto, {
  header: true,         // la primera fila son los nombres de campo
  dynamicTyping: true,  // "12" pasa a ser el número 12
  skipEmptyLines: true
});
resultado.data; // → [{ fecha: '2026-01-10', vendedor: 'Carlos', ... }, ...]
```

Sin `header: true` obtendrías arrays de arrays; sin `dynamicTyping`, todos los valores serían texto.

> **Nota:** como PapaParse es una librería CommonJS, en `angular.json` aparece `"allowedCommonJsDependencies": ["papaparse"]` para evitar un aviso en la compilación.


---

# 3 · Informes básicos con asistentes

## 3.1 ¿Qué es un asistente (schematic)?

Un **schematic** es una plantilla que el Angular CLI ejecuta para **generar archivos de código automáticamente**. Angular Material incluye varios que crean componentes ya montados:

```bash
ng generate @angular/material:table informe-pedidos
ng generate @angular/material:dashboard panel-ventas
```

| Schematic | Qué genera | Uso en informes |
|---|---|---|
| `table` | Tabla con `mat-table`, ordenación y paginación | Informes tabulares |
| `dashboard` | Cuadrícula de tarjetas (`mat-grid-list` + `mat-card`) | Paneles con gráficos  |

> **Idea importante:** el schematic genera código con **datos de ejemplo**. Tu trabajo es **modificarlo** para conectarlo a datos reales.

## 3.2 Qué archivos genera `table`

Dependiendo de la versión del CLI, el nombre de los archivos puede cambiar (`informe-pedidos.component.ts` o `informe-pedidos.ts`), pero genera siempre lo mismo:

| Archivo | Contenido |
|---|---|
| `.ts` | Componente: columnas, `MatPaginator`, `MatSort`, datos |
| `.html` | Plantilla con `<table mat-table>`, columnas y `<mat-paginator>` |
| `.css` | Estilos (si el proyecto está configurado para usar CSS) |
| `.spec.ts` | Pruebas unitarias |
| `...-datasource.ts` | `DataSource` con datos falsos, ordenación y paginación manual |

## 3.3 Anatomía de una tabla de Angular Material

```html
<table mat-table [dataSource]="dataSource" matSort>

  <!-- Una definición por cada columna -->
  <ng-container matColumnDef="cliente">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>Cliente</th>
    <td mat-cell *matCellDef="let p">{{ p.cliente?.nombre }}</td>
  </ng-container>

  <!-- Qué columnas se muestran y en qué orden -->
  <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
  <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
</table>

<mat-paginator [pageSizeOptions]="[5, 10, 25]" [pageSize]="5" />
```

| Elemento | Función |
|---|---|
| `matColumnDef="x"` | Define una columna con nombre `x` |
| `*matHeaderCellDef` | Plantilla de la **cabecera** de la columna |
| `*matCellDef="let p"` | Plantilla de la **celda**; `p` es la fila actual |
| `displayedColumns` | Array con los nombres de las columnas visibles, **en orden** |
| `matSort` / `mat-sort-header` | Activa la ordenación al hacer clic en la cabecera |
| `mat-paginator` | Paginador (anterior, siguiente, tamaño de página) |


## 3.5 Pipes de formato

Usar pipes para cambiar el dato a un formato deseado

## 3.6 Flujo de trabajo con el asistente

1. **Generar** el componente: `ng generate @angular/material:table informe-pedidos`
2. **Registrar** la ruta en `app.routes.ts`.
3. **Borrar** los datos de ejemplo y el `DataSource` generado (si usas `MatTableDataSource`).
4. **Definir** el modelo (`interface Pedido`).
5. **Inyectar** el servicio y cargar los datos reales.
6. **Ajustar** columnas, cabeceras y formatos.
7. **Comprobar** ordenación y paginación.
---

# 4 · Impresión de informes

El navegador puede imprimir una página o guardarla como PDF sin instalar una librería adicional. 

## 4.1 Abrir el cuadro de impresión con `window.print()`

`window.print()` es una función del navegador que abre el cuadro de impresión. Desde ahí, la persona puede elegir una impresora o seleccionar **Guardar como PDF**. 

En el componente:

```ts
imprimir(): void {
  window.print();
}
```

En la plantilla, el botón llama a ese método cuando se pulsa:

```html
<button class="no-print" (click)="imprimir()">
  Imprimir / Guardar PDF
</button>
```

## 4.2 Adaptar el diseño con `@media print`

La regla `@media print` agrupa estilos que se aplican al imprimir o al abrir la vista previa de impresión. 

Se pueden ocultar controles y quitar elementos decorativos:

```css
@media print {
  .no-print {
    display: none;
  }

  .informe {
    box-shadow: none;
    padding: 0;
  }
}
```

En este ejemplo, el botón no aparece en el papel ni en el PDF, y el informe se imprime sin sombra ni espacio interior adicional. La clase `no-print` puede asignarse a cualquier elemento que no tenga sentido incluir en la copia impresa.


# 5. Uso de ng2-charts en Angular

`ng2-charts` es la librería que proporciona directivas de Angular para usar [Chart.js](https://www.chartjs.org/).

**Documentación oficial:** https://valor-software.com/ng2-charts/

---

## 5.1. Instalación

La forma recomendada en la documentación es usar los schematics de Angular:

```bash
ng add ng2-charts
```

---

## 5.2. Configuración global

Hay que registrar los componentes de Chart.js en `app.config.ts`:

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

export const appConfig: ApplicationConfig = {
  providers: [
    provideCharts(withDefaultRegisterables()),
    // ...otros providers
  ],
};
```

---

## 5.3. Uso en un componente

Se importa la directiva `BaseChartDirective` en el componente:

```typescript
import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-mi-componente',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './mi-componente.html',
})
export class MiComponente {}
```

Existe **una única directiva para todos los tipos de gráfico**: `baseChart`. Se aplica sobre un elemento `<canvas>`.

---

## 5.4. Tipos de gráfico

Chart.js incluye 8 tipos de gráfico por defecto, que se indican con la propiedad `type`:

| Tipo | Descripción | Ejemplo en la documentación |
|---|---|---|
| `bar` | Compara valores entre categorías con barras verticales u horizontales. Es útil para ver diferencias y ordenar resultados. | https://valor-software.com/ng2-charts/bar |
| `line` | Une los valores con líneas para mostrar tendencias o cambios a lo largo del tiempo o de una secuencia ordenada. | https://valor-software.com/ng2-charts/line |
| `pie` | Representa cada valor como una porción de un círculo para mostrar cómo se reparte un total entre varias categorías. Funciona mejor con pocas categorías. | https://valor-software.com/ng2-charts/pie |
| `doughnut` | Similar al gráfico circular, muestra las proporciones de un total mediante segmentos en forma de anillo; el centro puede reservarse para información adicional. | https://valor-software.com/ng2-charts/doughnut |
| `radar` | Sitúa varias métricas en ejes que parten del centro y permite comparar perfiles o características de distintos elementos. | https://valor-software.com/ng2-charts/radar |
| `polarArea` | Distribuye los valores en sectores circulares de igual ángulo y representa su magnitud con el radio. Permite comparar categorías en una disposición radial. | https://valor-software.com/ng2-charts/polar-area |
| `bubble` | Representa puntos con coordenadas X e Y, y usa el tamaño de cada burbuja para mostrar una tercera variable numérica. | https://valor-software.com/ng2-charts/bubble |
| `scatter` | Muestra puntos definidos por pares de valores numéricos X e Y para explorar relaciones, agrupaciones o dispersión entre variables. | https://valor-software.com/ng2-charts/scatter |

---

## 5.5. Propiedades (inputs)

| Propiedad | Tipo | Descripción |
|---|---|---|
| `type` | `ChartType` | Tipo de gráfico. Por defecto, `bar`. | 
| `data` | `ChartData` | Conjunto de datos del gráfico (`labels` + `datasets`). |
| `options` | `ChartOptions` | Opciones de Chart.js (ejes, leyenda, tooltips, etc.). |

Para ver todas las opciones posibles de `options` hay que consultar la documentación de Chart.js: https://www.chartjs.org/docs/latest/


---

## 5.6. Ejemplo completo: gráfico de barras con Angular Material

**Componente (`grafico-ventas.ts`):**

```typescript
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-grafico-ventas',
  standalone: true,
  imports: [MatCardModule, BaseChartDirective],
  templateUrl: './grafico-ventas.html',
})
export class GraficoVentas {
  datosGrafico: ChartConfiguration<'bar'>['data'] = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr'],
    datasets: [
      { data: [120, 190, 90, 150], label: 'Ventas' },
    ],
  };

  opcionesGrafico: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
  };
}
```

**Plantilla (`grafico-ventas.html`):**

```html
<mat-card>
  <mat-card-header>
    <mat-card-title>Ventas mensuales</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    <canvas
      baseChart
      [type]="'bar'"
      [data]="datosGrafico"
      [options]="opcionesGrafico"
      aria-label="Gráfico de barras con las ventas mensuales"
      role="img">
    </canvas>
  </mat-card-content>
</mat-card>
```

> **Accesibilidad:** conviene añadir `role="img"` y un `aria-label` descriptivo al `<canvas>`, ya que los lectores de pantalla no pueden interpretar su contenido.


---

## 5.7. Eventos

| Evento | Se dispara cuando... |
|---|---|
| `chartClick` | Se hace clic en el gráfico. Devuelve los puntos y etiquetas activos. |
| `chartHover` | El ratón pasa sobre el gráfico. Devuelve los puntos y etiquetas activos. |

```html
<canvas baseChart
  [type]="'bar'"
  [data]="datosGrafico"
  (chartClick)="alHacerClic($event)">
</canvas>
```

```typescript
alHacerClic(evento: any) {
  console.log(evento.active); // elementos seleccionados
}
```

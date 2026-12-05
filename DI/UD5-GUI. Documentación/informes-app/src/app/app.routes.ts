import { Routes } from '@angular/router';
import { MaquetaInformeComponent } from './pages/maqueta-informe/maqueta-informe.component';
import { DatosBrutoComponent } from './pages/datos-bruto/datos-bruto.component';
import { InformePedidosComponent } from './pages/informe-pedidos/informe-pedidos.component';
import { InformeCsvComponent } from './pages/informe-csv/informe-csv.component';
import { VentasCategoriaComponent } from './pages/ventas-categoria/ventas-categoria.component';

/**
 * Define las rutas públicas de la aplicación y el componente que muestra
 * cada una. La ruta vacía redirige a la maqueta inicial.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'maqueta', pathMatch: 'full' },
  { path: 'maqueta', component: MaquetaInformeComponent },          
  { path: 'datos', component: DatosBrutoComponent },                
  { path: 'informe-pedidos', component: InformePedidosComponent },  
  { path: 'informe-csv', component: InformeCsvComponent },
  { path: 'ventas-categoria', component: VentasCategoriaComponent }
];

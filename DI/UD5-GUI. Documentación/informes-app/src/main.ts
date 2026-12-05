import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Inicializa la aplicación Angular con el componente raíz y su configuración.
 *
 * @remarks
 * Los errores de arranque se muestran por consola para facilitar su diagnóstico.
 */
bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));

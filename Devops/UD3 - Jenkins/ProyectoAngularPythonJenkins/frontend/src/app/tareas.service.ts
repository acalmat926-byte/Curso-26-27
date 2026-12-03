import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

@Injectable({ providedIn: 'root' })
export class TareasService {
  private http = inject(HttpClient);
  // Ruta relativa: en producción Nginx la redirige al servidor Python
  private url = '/api/tareas';

  listar() {
    return this.http.get<Tarea[]>(this.url);
  }

  crear(titulo: string) {
    return this.http.post<Tarea>(this.url, { titulo });
  }

  alternar(tarea: Tarea) {
    return this.http.patch<Tarea>(`${this.url}/${tarea.id}`, { completada: !tarea.completada });
  }

  borrar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

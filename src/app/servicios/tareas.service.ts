import { Injectable } from '@angular/core';
import { Tarea } from '../modelos/tarea.model';

@Injectable({ providedIn: 'root' })
export class TareasService {
  private tareas: Tarea[] = [];
  private contadorId = 1;

  obtener(pagina: number, tamaño: number): Tarea[] {
    const inicio = (pagina - 1) * tamaño;
    return this.tareas.slice(inicio, inicio + tamaño);
  }

  agregar(t: Omit<Tarea, 'id'>) {
    const nueva: Tarea = { id: this.contadorId++, ...t };
    this.tareas.push(nueva);
  }

  borrar(id: number) {
    this.tareas = this.tareas.filter(x => x.id !== id);
  }

  total(): number {
    return this.tareas.length;
  }
}

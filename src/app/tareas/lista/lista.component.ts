import { Component, OnInit } from '@angular/core';
import { TareasService } from 'src/app/servicios/tareas.service';
import { Tarea } from 'src/app/modelos/tarea.model';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css']
})
export class ListaComponent implements OnInit {
  pagina = 1;
  tamaño = 5;
  tareas: Tarea[] = [];
  totalPaginas: number[] = [];

  constructor(private servicio: TareasService) {}

  ngOnInit() {
    this.actualizar();
  }

  actualizar() {
    this.tareas = this.servicio.obtener(this.pagina, this.tamaño);
    const total = this.servicio.total();
    const paginas = Math.ceil(total / this.tamaño);
    this.totalPaginas = Array.from({ length: paginas }, (_, i) => i + 1);
  }

  cambiarPagina(p: number) {
    this.pagina = p;
    this.actualizar();
  }

  borrar(id: number) {
    this.servicio.borrar(id);
    this.actualizar();
  }
}

import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TareasService } from 'src/app/servicios/tareas.service';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  form = this.fb.group({
    nombre: ['', Validators.required],
    prioridad: [1, [Validators.required, Validators.min(1), Validators.max(3)]],
    descripcion: ['']
  });

  constructor(private fb: FormBuilder, private servicio: TareasService) {}

  guardar() {
    if (this.form.valid) {
      this.servicio.agregar(this.form.value);
      this.form.reset();
    }
  }
}

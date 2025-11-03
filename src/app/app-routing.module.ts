import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaComponent } from './tareas/lista/lista.component';
import { FormularioComponent } from './tareas/formulario/formulario.component';


const routes: Routes = [
  { path: 'tareas', component: ListaComponent },
  { path: 'nueva', component: FormularioComponent },
  { path: '', redirectTo: 'tareas', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

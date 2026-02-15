import { Routes } from '@angular/router';
import {ListaAlumnos} from './components/features/alumnos/lista-alumnos/lista-alumnos';
import {ListaCategorias} from './components/features/categorias/lista-categorias/lista-categorias';

export const routes: Routes = [
// Redirección: Si entran a la raíz, llévalos a /alumnos
  { path: '', redirectTo: '/alumnos', pathMatch: 'full' },

  // Ruta directa: Carga el componente que acabamos de crear
  { path: 'alumnos', component: ListaAlumnos },

  { path: 'categorias', component: ListaCategorias },

  // (Opcional) Wildcard: Si escriben cualquier cosa rara, redirige al inicio
  { path: '**', redirectTo: '/alumnos' }
];

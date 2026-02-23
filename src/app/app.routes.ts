import { Routes } from '@angular/router';
import {ListaAlumnos} from './components/features/alumnos/lista-alumnos/lista-alumnos';
import {ListaCategorias} from './components/features/categorias/lista-categorias/lista-categorias';
import {NuevaSolicitud} from './components/features/solicitudes/nueva-solicitud/nueva-solicitud';
import {RegistrarAlumno} from './components/features/alumnos/registrar-alumno/registrar-alumno';
import {CrearCategoria} from './components/features/categorias/crear-categoria/crear-categoria';

export const routes: Routes = [
// Redirección: Si entran a la raíz, llévalos a /alumnos
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard-component/dashboard-component').then(m => m.DashboardComponent),
  },
  {
    path: 'alumnos',
    loadComponent: () => import('./components/features/alumnos/lista-alumnos/lista-alumnos').then(m => m.ListaAlumnos)
  },
  {
    path: 'alumnos/nuevo',
    loadComponent: () => import('./components/features/alumnos/registrar-alumno/registrar-alumno').then(m => m.RegistrarAlumno)
  },
  {
    path: 'categorias',
    loadComponent: () => import('./components/features/categorias/lista-categorias/lista-categorias').then(m => m.ListaCategorias)
  },
  {
    path: 'categorias/nuevo',
    loadComponent: () => import('./components/features/categorias/crear-categoria/crear-categoria').then(m => m.CrearCategoria)
  },
  {
    path: 'solicitudes',
    loadComponent: () => import('./components/features/solicitudes/nueva-solicitud/nueva-solicitud').then(m => m.NuevaSolicitud)
  },
  {
    path: 'solicitudes/detalle/:id',
    loadComponent: () => import('./components/features/solicitudes/detalle-solicitud/detalle-solicitud').then(m => m.DetalleSolicitud)
  },

  { path: '**', redirectTo: '/dashboard'},
];

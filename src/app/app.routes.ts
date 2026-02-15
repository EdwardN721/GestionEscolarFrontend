import { Routes } from '@angular/router';
import {ListaAlumnos} from './components/features/alumnos/lista-alumnos/lista-alumnos';
import {ListaCategorias} from './components/features/categorias/lista-categorias/lista-categorias';
import {NuevaSolicitud} from './components/features/solicitudes/nueva-solicitud/nueva-solicitud';
import {RegistrarAlumno} from './components/features/alumnos/registrar-alumno/registrar-alumno';
import {CrearCategoria} from './components/features/categorias/crear-categoria/crear-categoria';

export const routes: Routes = [
// Redirección: Si entran a la raíz, llévalos a /alumnos
  { path: '', redirectTo: '/alumnos', pathMatch: 'full' },

  // Ruta directa: Carga el componente que acabamos de crear
  { path: 'alumnos', component: ListaAlumnos },

  { path: 'alumnos/nuevo', component: RegistrarAlumno },

  { path: 'categorias', component: ListaCategorias },

  { path: 'categorias/nuevo', component: CrearCategoria },

  { path: 'solicitudes/detalle/:id',
    loadComponent: () => import('./components/features/solicitudes/detalle-solicitud/detalle-solicitud')
      .then(m => m.DetalleSolicitud)
  },

  { path: 'solicitudes', component: NuevaSolicitud },

  // (Opcional) Wildcard: Si escriben cualquier cosa rara, redirige al inicio
  { path: '**', redirectTo: '/alumnos' }
];

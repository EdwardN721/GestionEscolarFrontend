import {Component, signal} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {
  totalAlumnos = signal<number>(1250);
  solicitudesPendientes = signal<number>(14);
  categoriasActivas = signal<number>(8);
  tasaAprobacion = signal<string>('92%');

  // Datos para la tabla de actividad reciente
  recientes = signal([
    { id: 1, alumno: 'Eduardo G.', tramite: 'Certificado', estado: 'Pendiente', fecha: 'Hoy' },
    { id: 2, alumno: 'Ana López', tramite: 'Inscripción', estado: 'Completado', fecha: 'Ayer' },
    { id: 3, alumno: 'Roberto M.', tramite: 'Baja Temporal', estado: 'Rechazado', fecha: '15 Feb' },
  ]);
}

import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {AlumnoService} from '../../../../core/services/alumno/alumno.service';
import {debounceTime} from 'rxjs';
import {Alumno} from '../../../../core/models/alumno.model';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {map} from 'rxjs/operators';
import {toSignal} from '@angular/core/rxjs-interop';
import {RouterLink} from '@angular/router';
import {ConvertirFecha} from '../../../../shared/convertir-fecha';

@Component({
  selector: 'app-lista-alumnos',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './lista-alumnos.html',
  styleUrl: './lista-alumnos.css',
})
export class ListaAlumnos implements OnInit {
  private alumnoService = inject(AlumnoService);

  alumnos = signal<Alumno[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  searchControl = new FormControl();
  terminoBusqueda = toSignal(
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      map(term => term?.toLocaleLowerCase() || ''),
    ),
    { initialValue: '' }
  );

  alumnosFiltrados = computed(() => {
    const term = this.terminoBusqueda()
    const lista = this.alumnos();

    if (!term) return lista;

    return lista.filter( a =>
    a.fullName.toLowerCase().includes(term.toLowerCase()) ||
    a.matricula.toLowerCase().includes(term.toLowerCase())
    );
  });

  ngOnInit() {
    this.cargarAlumnos();
  }

  cargarAlumnos() {
    this.alumnoService.obtenerAlumnos().subscribe({
      next: (data) => {
        this.alumnos.set(data);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error("Error: ", error);
        this.cargando.set(false);
      }
    })
  }

  protected readonly ConvertirFecha = ConvertirFecha;
}

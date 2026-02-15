import {Component, inject, OnInit} from '@angular/core';
import {AlumnoService} from '../../../../core/services/alumno.service';
import {combineLatest, debounceTime, Observable, startWith} from 'rxjs';
import {Alumno} from '../../../../core/models/alumno.model';
import {AsyncPipe, DatePipe} from '@angular/common';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {map} from 'rxjs/operators';

@Component({
  selector: 'app-lista-alumnos',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    ReactiveFormsModule
  ],
  templateUrl: './lista-alumnos.html',
  styleUrl: './lista-alumnos.css',
})
export class ListaAlumnos implements OnInit {
  private alumnoService = inject(AlumnoService);

  public searchControl = new FormControl('');
  public vm$!: Observable<{ alumnos: Alumno[], loading: boolean }>;

  ngOnInit(): void {
    const alumnos$ = this.alumnoService.obtenerAlumnos();

    const searchTerm$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300), // Espera 300 ms a que termine de escribir
      map(term => term?.toUpperCase() || '')
    );

    this.vm$ = combineLatest([alumnos$, searchTerm$]).pipe(
      map(([alumnos, term]) => {
        const filtrados = alumnos.filter(alumno =>
          alumno.fullName.toLowerCase().includes(term) ||
          alumno.matricula.toLowerCase().includes(term)
        );
        return { alumnos: filtrados, loading: false };
      })
    );
  }
}

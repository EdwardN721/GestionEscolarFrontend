import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AlumnoService} from '../../../../core/services/alumno/alumno.service';
import {Router, RouterLink} from '@angular/router';
import {CrearAlumnoDto} from '../../../../core/models/alumno.model';

@Component({
  selector: 'app-registrar-alumno',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './registrar-alumno.html',
  styleUrl: './registrar-alumno.css',
})

export class RegistrarAlumno {
  private fb = inject(FormBuilder);
  private alumnoService: AlumnoService = inject(AlumnoService);
  private router: Router = inject(Router);

  guardando = signal<boolean>(false);
  error = signal<string | null>(null);

  form: FormGroup = this.fb.group({
    matricula: ['', [Validators.required, Validators.minLength(5)]],
    nombre: ['', [Validators.required]],
    primerApellido: ['', [Validators.required]],
    segundoApellido: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required]]
  });

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set(null);

    const alumnoNuevo = this.form.value as CrearAlumnoDto;

    this.alumnoService.registrarAlumno(alumnoNuevo).subscribe({
      next: () => {
        this.router.navigate(['/alumnos']);
      },
      error: (err) => {
        console.error('Error: ', err);
        this.error.set("Ocurrió un error al intentar registrar el alumno.");
        this.guardando.set(false);
      }
    })
  }
}

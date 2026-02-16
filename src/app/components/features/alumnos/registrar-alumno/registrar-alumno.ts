import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AlumnoService} from '../../../../core/services/alumno/alumno.service';
import {Router, RouterLink} from '@angular/router';
import {CrearAlumnoDto} from '../../../../core/models/alumno.model';
import Swal from 'sweetalert2';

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
    segundoApellido: ['',],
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
        Swal.fire({
          title: '¡Éxito!',
          text: 'Alumno registrado correctamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#2563EB',
        })
        this.router.navigate(['/alumnos']);
      },
      error: (err) => {
        Swal.fire('Error', 'No se pudo guardar el alumno.', 'error');
        console.error('Error: ', err);
        this.error.set("Ocurrió un error al intentar registrar el alumno.");
        this.guardando.set(false);
      }
    })
  }
}

import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CategoriaService} from '../../../../core/services/categoria/categoria.service';
import {Router, RouterLink} from '@angular/router';
import {CategoriaDto} from '../../../../core/models/catalogo.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-categoria',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './crear-categoria.html',
  styleUrl: './crear-categoria.css',
})

export class CrearCategoria {
  private fb = inject(FormBuilder);
  private categoriaService: CategoriaService = inject(CategoriaService);
  private router = inject(Router);

  guardando = signal<boolean>(false);
  error = signal<string | null>(null);

  form: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: [''],
    activo: ['', Validators.required],
  });

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set(null);

    const categoriaNueva = this.form.value as CategoriaDto;

    this.categoriaService.crearCategoria(categoriaNueva).subscribe({
      next: () => {
        Swal.fire({
          title: '¡Éxito!',
          text: 'Categoria creada correctamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#2563EB',
        })
        this.router.navigate(['/categorias']);
      },
      error: (err) => {
        Swal.fire('Error', 'No se pudo crear la categoria.', 'error');
        console.error("Error: ", err);
        this.guardando.set(false);
        this.error.set("Ocurrió un error al intentar crear la categoria.");
      }
    })
  }
}

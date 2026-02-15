import {Component, computed, inject, OnInit, signal} from '@angular/core';
import { CategoriaService} from '../../../../core/services/categoria/categoria.service';
import { CategoriaDto} from '../../../../core/models/catalogo.model';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {debounceTime} from 'rxjs';
import {map} from 'rxjs/operators';

@Component({
  selector: 'app-lista-categorias',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink
  ],
  standalone: true,
  templateUrl: './lista-categorias.html',
  styleUrl: './lista-categorias.css',
})
export class ListaCategorias implements OnInit {
  private categoriasService: CategoriaService = inject(CategoriaService);

  categorias = signal<CategoriaDto[]>([]);
  cargando = signal<boolean> (false);
  errores = signal<string | null> (null);

  searchControl = new FormControl();

  terminoBusqueda = toSignal(
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      map(term => term?.toLocaleLowerCase() || '')
    ),
    { initialValue: '' }
  )

  categoriasFiltradas = computed(() => {
    const term = this.terminoBusqueda();
    const lista = this.categorias();

    if (!term) return lista;

    return lista.filter(c =>
      c.nombre.toLowerCase().includes(term.toLocaleLowerCase())
    );
  });

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriasService.obtenerCategorias().subscribe({
      next: ( data ) => {
        this.categorias.set(data);
        this.cargando.set(false)
      },
      error: error => {
        console.log("Error al cargar categorias: ", error);
        this.errores.set(error.message);
      }
    })
  }
}

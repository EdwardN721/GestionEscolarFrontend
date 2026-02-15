import { Component, inject, signal } from '@angular/core';
import { CategoriaService} from '../../../../core/services/categoria/categoria.service';
import { CategoriaDto} from '../../../../core/models/catalogo.model';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-lista-categorias',
  imports: [
    AsyncPipe,
    FormsModule,
    ReactiveFormsModule,
    RouterLink
  ],
  standalone: true,
  templateUrl: './lista-categorias.html',
  styleUrl: './lista-categorias.css',
})
export class ListaCategorias {
  private categoriasService: CategoriaService = inject(CategoriaService);
  categorias = signal<CategoriaDto[]>([]);
  cargando = signal<boolean> (false);
  errores = signal<string | null> (null);

  constructor() {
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

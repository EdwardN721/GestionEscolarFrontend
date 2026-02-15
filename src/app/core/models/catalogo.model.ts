export interface CrearCategoriaDto {
  nombre: string;
  descripcion: string;
  activo: boolean;
}

export interface CategoriaDto extends CrearCategoriaDto {
  id: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

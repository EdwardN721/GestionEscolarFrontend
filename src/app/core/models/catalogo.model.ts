export interface CrearCategoriaDto {
  nombre: string;
  descripcion: string;
  activo: boolean;
}

export interface CategoriaDto extends CrearCategoriaDto {
  id: string;
  fechaRegistro: string;
  fechaModificacion: string;
  eliminado: boolean;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
  fechaRegistro: Date;
  fechaModificacion: Date;
  eliminado: boolean;
}

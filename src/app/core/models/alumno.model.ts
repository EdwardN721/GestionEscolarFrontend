export interface CrearAlumnoDto{
  matricula: string,
  nombre: string,
  primerApellido: string,
  segundoApellido: string,
  email: string,
  telefono: string;
}

export interface AlumnoDto extends CrearAlumnoDto{
  id: string,
  fechaRegistro: string;
  fechaModificacion: string;
  eliminado: boolean;
}

export interface Alumno {
  id: string;
  fullName: string;
  matricula: string;
  email: string;
  telefono: string;
  fechaRegistro: Date;
  fechaModificacion: Date;
  eliminado: boolean;
}

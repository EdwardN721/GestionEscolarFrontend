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
}

export interface Alumno {
  id: string;
  fullName: string;
  matricula: string;
  email: string;
  telefono: string;
  fechaRegistro: Date;
}

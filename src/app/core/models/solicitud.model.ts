import {EnumEstadoSolicitud} from './enums/Enums';
import {DocumentoDto} from './documentos.model';

export interface CrearSolicitudDto {
  idAlumno: string;
  idCategoria: string;
  nombreArchivoOriginal: string;
  pesoEnBytes: number;
}

export interface  CrearSolicitudRequest{
  idAlumno: string;
  idServicio: string;
  blobName: string;
  nombreOriginal: string;
  pesoTotal: number;
  listaBloques: number[];
}

export interface SolicitudDto extends CrearSolicitudDto {
  id: string;
  folio: string;
  fechaSolicitud: string;
  estado: EnumEstadoSolicitud;
  nombre: string;
  matriculaAlumno: string;
  nombreServicio: string;
  documentos:DocumentoDto[];
  fechaRegistro: string;
  fechaModificacion: string;
  eliminado: boolean;
}

import {EnumEstadoValidacion} from './enums/Enums';

export interface DocumentoDto {
  id: string;
  nombreOriginal: string;
  extension: string;
  peso: number;
  urlArchivo: string;
  estadoValidacion: EnumEstadoValidacion; // <--- Referencia al Enum
  fechaCarga: string;
  fechaRegistro: string;
  fechaModificacion: string;
  eliminado: boolean;
}

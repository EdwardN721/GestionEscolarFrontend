import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import {Alumno, AlumnoDto, CrearAlumnoDto} from '../../models/alumno.model';
import {environment} from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})

export class AlumnoService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/api/Alumno`;

  obtenerAlumnos(): Observable<Alumno[]> {
    return this.http.get<AlumnoDto[]>(this.apiUrl).pipe(
      map((dtos) => dtos.map(dto => this.mapToModel(dto)))
    )
  }

  obtenerAlumnoPorId(id: string): Observable<Alumno>{
    return this.http.get<AlumnoDto>(`${this.apiUrl}/id/${id}`).pipe(
      map(dto => this.mapToModel(dto))
    );
  }

  registrarAlumno(alumno: CrearAlumnoDto): Observable<Alumno>{
    return this.http.post<AlumnoDto>(this.apiUrl, alumno).pipe(
      map(dto => this.mapToModel(dto))
    );
  }

  private mapToModel(dto: AlumnoDto): Alumno{
    return {
      id: dto.id,
      matricula: dto.matricula,
      fullName: `${dto.nombre} ${dto.primerApellido} ${dto.segundoApellido}`,
      email: dto.email,
      telefono: dto.telefono,
      fechaRegistro: new Date(dto.fechaRegistro),
      eliminado: dto.eliminado,
      fechaModificacion: new Date(dto.fechaModificacion),
    }
  }
}

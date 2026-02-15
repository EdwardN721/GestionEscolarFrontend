import { Injectable } from '@angular/core';
import {environment} from '../../../../environments/environment.development';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CrearSolicitudRequest, SolicitudDto} from '../../models/solicitud.model';

@Injectable({
  providedIn: 'root',
})
export class SolicitudService {
  private apiUrl = `${environment.apiUrl}/api/Solicitud`;

  constructor(private http: HttpClient) {
  }

  obtenerSolicitudPorId(id: string) : Observable<SolicitudDto> {
    return this.http.get<SolicitudDto>(`${this.apiUrl}/${id}`);
  }

  subirChunk(blobName: string, chunk: Blob, index: number): Observable<void> {
    const formData = new FormData();
    formData.append('file', chunk);

    return this.http.post<void>(`${this.apiUrl}/upload-chunk?blobName=${blobName}&index=${index}`,
      formData
    );
  }

  crearSolicitud(request: CrearSolicitudRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/crear`, request);
  }
}

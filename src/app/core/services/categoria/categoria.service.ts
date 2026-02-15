import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {Categoria, CategoriaDto, CrearCategoriaDto} from '../../models/catalogo.model';
import {environment} from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private apiUrl = `${environment.apiUrl}/api/CatalogoServicio`;

  constructor(private http: HttpClient) {
  }

  obtenerCategorias(): Observable<CategoriaDto[]> {
    return this.http.get<CategoriaDto[]>(this.apiUrl);
  }

  crearCategoria(categoria: CrearCategoriaDto): Observable<CategoriaDto>{
    return this.http.post<CategoriaDto>(this.apiUrl, categoria);
  }

}

import {Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {SolicitudService} from '../../../../core/services/solicitud/solicitud.service';
import {SolicitudDto} from '../../../../core/models/solicitud.model';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-detalle-solicitud',
  imports: [RouterLink, DatePipe],
  templateUrl: './detalle-solicitud.html',
  styleUrl: './detalle-solicitud.css',
})

export class DetalleSolicitud implements OnInit {
  private route: ActivatedRoute = inject(ActivatedRoute);
  private solicitudService: SolicitudService = inject(SolicitudService);

  solicitud = signal<SolicitudDto | null>(null)
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id){
      this.cargarSolicitud(id);
    } else {
      this.error.set('No se proporcionó un Id de solicitud válido.');
      this.cargando.set(false);
    }
  }

  cargarSolicitud(id: string): void {
    this.cargando.set(true);

    this.solicitudService.obtenerSolicitudPorId(id).subscribe({
      next: (data) => {
        this.solicitud.set(data);
        this.cargando.set(false);
      },
      error: error => {
        console.error('Error: ', error);
        this.error.set('No se pudo cargar la solicitud.');
        this.cargando.set(false);
      }
    })
  }
}

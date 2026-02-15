import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {SolicitudService} from '../../../../core/services/solicitud/solicitud.service';
import {Router, RouterLink} from '@angular/router';
import {CrearSolicitudRequest} from '../../../../core/models/solicitud.model';

@Component({
  selector: 'app-nueva-solicitud',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './nueva-solicitud.html',
  styleUrl: './nueva-solicitud.css',
})

export class NuevaSolicitud {
  private fb = inject(FormBuilder);
  private solicitudService = inject(SolicitudService);
  private router = inject(Router);

  private readonly CHUNK_SIZE = 1 * 1024 * 1024;

  archivoSeleccionado: File | null = null;
  progreso = signal<number>(0);
  subiendo = signal<boolean>(false);

  form: FormGroup = this.fb.group({
    idAlumno: ['', Validators.required],
    idServicio: ['', Validators.required]
  });

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.archivoSeleccionado = file;
    }
  }

  async guardar() {
    if (this.form.invalid || !this.archivoSeleccionado) return;

    this.subiendo.set(true);
    this.progreso.set(1);

    try {
      const file = this.archivoSeleccionado;
      const extension = file.name.split('.').pop();
      const blobName = `${self.crypto.randomUUID()}.${extension}`;
      const totalChunks = Math.ceil(file.size / this.CHUNK_SIZE);
      const listaBloques: number[] = [];

      for (let i = 0; i < totalChunks; i++) {
        const start = i * this.CHUNK_SIZE;
        const end = Math.min(file.size, start + this.CHUNK_SIZE);
        const chunk = file.slice(start, end);

        await new Promise<void>((resolve, reject) => {
          this.solicitudService.subirChunk(blobName, chunk, i).subscribe({
            next: () => resolve(),
            error: (err) => reject(err),
          });
        });

        listaBloques.push(i);

        const porcentaje = Math.round(((i + 1) / totalChunks) * 100);
        this.progreso.set(porcentaje);
      }
      const request: CrearSolicitudRequest = {
        idAlumno: this.form.value.idAlumno,
        idServicio: this.form.value.idServicio,
        blobName: blobName,
        nombreOriginal: file.name,
        pesoTotal: file.size,
        listaBloques: listaBloques
      };

      this.solicitudService.crearSolicitud(request).subscribe({
        next: (res) => {
          alert('Solicitud creada con éxito.');
          this.router.navigate(['/solicitudes']);
        },
        error: (err) => {
          console.error(err);
          alert('Error al finalizar la solicitud.');
          this.subiendo.set(false);
        }
      });
    } catch (error) {
      console.error(error);
      alert('Falló la subida del archivo.');
      this.subiendo.set(false);
    }
  }
}

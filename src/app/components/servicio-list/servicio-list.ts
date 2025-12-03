import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ServicioService } from '../../services/servicio.service';

@Component({
  selector: 'app-servicio-list',
  imports: [CommonModule],
  templateUrl: './servicio-list.html',
  styleUrl: './servicio-list.css',
})
export class ServicioList {
  private servicioService = inject(ServicioService);
  private router = inject(Router);

  serviciosCalculados = computed(() =>
    this.servicioService.getServicios()().map(servicio =>
      this.servicioService.calcularServicioCompleto(servicio)
    )
  );

  nuevoServicio(): void {
    this.router.navigate(['/servicios/nuevo']);
  }

  editarServicio(codigo: string): void {
    this.router.navigate(['/servicios/editar', codigo]);
  }

  eliminarServicio(codigo: string): void {
    if (confirm('¿Está seguro de eliminar este servicio?')) {
      this.servicioService.deleteServicio(codigo);
    }
  }
}

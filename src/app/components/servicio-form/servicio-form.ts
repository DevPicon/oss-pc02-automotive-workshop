import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ServicioService } from '../../services/servicio.service';
import { Servicio } from '../../models/servicio.model';

@Component({
  selector: 'app-servicio-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './servicio-form.html',
  styleUrl: './servicio-form.css',
})
export class ServicioForm implements OnInit {
  private servicioService = inject(ServicioService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  servicio: Servicio = {
    codigoServicio: '',
    descripcionServicio: '',
    precioBase: 0,
    kilometrajeVehiculo: 0,
    fechaProgramada: new Date(),
    placaVehiculo: ''
  };

  fechaProgramadaString: string = '';
  modoEdicion = false;
  codigoOriginal = '';
  fechaMinima: string;

  preview = computed(() => {
    if (this.servicio.precioBase > 0) {
      return this.servicioService.calcularServicioCompleto(this.servicio);
    }
    return null;
  });

  constructor() {
    const hoy = new Date();
    this.fechaMinima = hoy.toISOString().split('T')[0];
    this.fechaProgramadaString = this.fechaMinima;
  }

  ngOnInit(): void {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo) {
      this.modoEdicion = true;
      this.codigoOriginal = codigo;
      const servicioExistente = this.servicioService.getServicioById(codigo);
      if (servicioExistente) {
        this.servicio = { ...servicioExistente };
        this.fechaProgramadaString = this.convertirFechaAString(this.servicio.fechaProgramada);
      } else {
        this.router.navigate(['/servicios']);
      }
    }
  }

  convertirFechaAString(fecha: Date): string {
    if (fecha instanceof Date) {
      return fecha.toISOString().split('T')[0];
    }
    if (typeof fecha === 'string') {
      return new Date(fecha).toISOString().split('T')[0];
    }
    return new Date().toISOString().split('T')[0];
  }

  onSubmit(): void {
    this.servicio.fechaProgramada = new Date(this.fechaProgramadaString);

    if (this.modoEdicion) {
      this.servicioService.updateServicio(this.codigoOriginal, this.servicio);
    } else {
      this.servicioService.createServicio(this.servicio);
    }
    this.router.navigate(['/servicios']);
  }

  cancelar(): void {
    this.router.navigate(['/servicios']);
  }

  validarCodigoUnico(): boolean {
    if (this.modoEdicion) return true;
    return !this.servicioService.existeCodigoServicio(this.servicio.codigoServicio);
  }
}

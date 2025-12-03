import { Injectable, signal } from '@angular/core';
import { Servicio, ServicioCalculado } from '../models/servicio.model';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  private readonly DESCUENTO_PORCENTAJE = 0.15;
  private readonly KILOMETRAJE_MINIMO_DESCUENTO = 50000;
  private readonly CARGO_AMBIENTAL = 8.00;
  private readonly IGV_PORCENTAJE = 0.18;

  private servicios = signal<Servicio[]>([]);

  constructor() {
    this.inicializarDatosEjemplo();
  }

  private inicializarDatosEjemplo(): void {
    const serviciosEjemplo: Servicio[] = [
      {
        codigoServicio: 'SRV001',
        descripcionServicio: 'Cambio de aceite y filtros',
        precioBase: 150.00,
        kilometrajeVehiculo: 75000,
        fechaProgramada: new Date('2025-12-10'),
        placaVehiculo: 'ABC-123'
      },
      {
        codigoServicio: 'SRV002',
        descripcionServicio: 'Mantenimiento preventivo completo',
        precioBase: 200.00,
        kilometrajeVehiculo: 30000,
        fechaProgramada: new Date('2025-12-15'),
        placaVehiculo: 'XYZ-789'
      }
    ];
    this.servicios.set(serviciosEjemplo);
  }

  getServicios() {
    return this.servicios.asReadonly();
  }

  getServiciosCalculados() {
    return signal(
      this.servicios().map(servicio => this.calcularServicioCompleto(servicio))
    );
  }

  getServicioById(codigo: string): Servicio | undefined {
    return this.servicios().find(s => s.codigoServicio === codigo);
  }

  createServicio(servicio: Servicio): boolean {
    if (this.getServicioById(servicio.codigoServicio)) {
      console.error('Ya existe un servicio con ese código');
      return false;
    }
    this.servicios.update(servicios => [...servicios, servicio]);
    return true;
  }

  updateServicio(codigo: string, servicioActualizado: Servicio): boolean {
    const index = this.servicios().findIndex(s => s.codigoServicio === codigo);
    if (index === -1) {
      console.error('Servicio no encontrado');
      return false;
    }
    this.servicios.update(servicios => {
      const nuevosServicios = [...servicios];
      nuevosServicios[index] = { ...servicioActualizado, codigoServicio: codigo };
      return nuevosServicios;
    });
    return true;
  }

  deleteServicio(codigo: string): boolean {
    const serviciosActuales = this.servicios();
    const serviciosFiltrados = serviciosActuales.filter(s => s.codigoServicio !== codigo);
    if (serviciosActuales.length === serviciosFiltrados.length) {
      console.error('Servicio no encontrado');
      return false;
    }
    this.servicios.set(serviciosFiltrados);
    return true;
  }

  calcularDescuento(precioBase: number, kilometraje: number): number {
    if (kilometraje > this.KILOMETRAJE_MINIMO_DESCUENTO) {
      return precioBase * this.DESCUENTO_PORCENTAJE;
    }
    return 0;
  }

  calcularCargoAmbiental(): number {
    return this.CARGO_AMBIENTAL;
  }

  calcularSubtotal(precioBase: number, descuento: number, cargoAmbiental: number): number {
    return precioBase - descuento + cargoAmbiental;
  }

  calcularIGV(subtotal: number): number {
    return subtotal * this.IGV_PORCENTAJE;
  }

  calcularTotal(subtotal: number, igv: number): number {
    return subtotal + igv;
  }

  calcularServicioCompleto(servicio: Servicio): ServicioCalculado {
    const descuento = this.calcularDescuento(servicio.precioBase, servicio.kilometrajeVehiculo);
    const cargoAmbiental = this.calcularCargoAmbiental();
    const subtotal = this.calcularSubtotal(servicio.precioBase, descuento, cargoAmbiental);
    const igv = this.calcularIGV(subtotal);
    const total = this.calcularTotal(subtotal, igv);

    return {
      ...servicio,
      descuento,
      cargoAmbiental,
      subtotal,
      igv,
      total
    };
  }

  existeCodigoServicio(codigo: string): boolean {
    return this.servicios().some(s => s.codigoServicio === codigo);
  }
}

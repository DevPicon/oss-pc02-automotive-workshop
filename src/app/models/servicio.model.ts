export interface Servicio {
  codigoServicio: string;
  descripcionServicio: string;
  precioBase: number;
  kilometrajeVehiculo: number;
  fechaProgramada: Date;
  placaVehiculo: string;
}

export interface ServicioCalculado extends Servicio {
  descuento: number;
  cargoAmbiental: number;
  subtotal: number;
  igv: number;
  total: number;
}

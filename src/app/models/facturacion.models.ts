export interface Cliente {
  clienteID: number;
  nombre: string;
  apellido: string;
}

export interface Producto {
  productoID: number;
  nombre: string;
  precioActual: number;
  urlImagen: string;
}

// Para la tabla de detalles
export interface DetalleFactura {
  productoID: number;
  productoNombre?: string;
  cantidad: number;
  precioUnitario: number;
  urlImagen?: string;
  total: number;
}

// Para enviar a la API
export interface FacturaParaCrear {
  clienteID: number;
  numeroFactura: string;
  totalFacturado: number;
  detalles: { // Coincide con el TVP
    productoID: number;
    cantidad: number;
    precioUnitario: number;
  }[];
}
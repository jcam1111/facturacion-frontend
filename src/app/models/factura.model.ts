export interface Factura {
  id: number;
  numeroFactura: string;
  nombreCliente: string; // Asumimos que el backend nos dará el nombre para facilidad
  fecha: Date;
  total: number;
  estado: string; // Ej: 'Pagada', 'Pendiente', 'Anulada'
}
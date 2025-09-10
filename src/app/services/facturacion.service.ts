import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, Producto, FacturaParaCrear } from '../models/facturacion.models';
import { Factura } from '../models/factura.model';
import { FacturaResultado } from '../models/factura-resultado.model';

@Injectable({ providedIn: 'root' })
export class FacturacionService {
  // private apiUrl = 'https://localhost:7001/api/facturacion'; // URL de tu API
  private apiUrl = 'https://localhost:7285/api/facturacion'; // URL de tu API
  

  constructor(private http: HttpClient) {}

  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiUrl}/clientes`);
  }

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos`);
  }

  getImpuestoPorcentaje(): Observable<{ valor: string }> {
    return this.http.get<{ valor: string }>(`${this.apiUrl}/configuracion/IMPUESTO_PORCENTAJE`);
  }

  guardarFactura(factura: FacturaParaCrear): Observable<any> {
    return this.http.post(`${this.apiUrl}/facturas`, factura);
  }

  /**
   * Busca facturas basadas en criterios de búsqueda.
   * @param criteria Objeto con los criterios de búsqueda (ej. { numero: 'FAC-001', clienteId: 5 })
   * @returns Un Observable con un array de facturas que coinciden.
   */
  buscarFacturas(criteria: any): Observable<Factura[]> {
    let params = new HttpParams();

    // Construimos los parámetros de la URL solo si tienen valor
    for (const key in criteria) {
      if (criteria[key]) { // Si el criterio no es nulo o vacío
        params = params.append(key, criteria[key]);
      }
    }

    return this.http.get<Factura[]>(`${this.apiUrl}/facturas/buscar`, { params });
  }

  //  // 1. Obtiene la lista de todos los clientes para el dropdown
  // getClientes(): Observable<Cliente[]> {
  //   return this.http.get<Cliente[]>(`${this.apiUrl}/clientes`);
  // }

  // 2. Busca facturas por el ID del cliente
  buscarFacturasPorCliente(clienteId: number): Observable<FacturaResultado[]> {
    return this.http.get<FacturaResultado[]>(`${this.apiUrl}/facturas/por-cliente/${clienteId}`);
  }

  // 3. Busca una factura por su número exacto
  buscarFacturaPorNumero(numero: string): Observable<FacturaResultado[]> {
    // La API podría devolver un solo objeto, pero lo tratamos como un array para consistencia
    return this.http.get<FacturaResultado[]>(`${this.apiUrl}/facturas/por-numero/${numero}`);
  }

  // Servicios de búsqueda
}
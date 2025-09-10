import { Component, OnInit } from '@angular/core';
import { FacturacionService } from '../../services/facturacion.service';
import { CommonModule } from '@angular/common'; // Often needed for *ngIf, *ngFor
import { FormsModule } from '@angular/forms'; // <-- 1. Import FormsModule here
import { Cliente } from '../../models/facturacion.models';
import { FacturaResultado } from '../../models/factura-resultado.model';
import { Observable } from 'rxjs';
// ... otros imports

@Component({
  selector: 'app-factura-busqueda',
  templateUrl: './factura-busqueda.component.html', 
   standalone: true, // If this line exists...
  imports: [CommonModule, FormsModule], // <-- 2. Add FormsModule to the 'imports' array
   styleUrls: ['./factura-busqueda.component.css'] // Añadimos un archivo de estilos
  // ...
})
export class FacturaBusquedaComponent implements OnInit {
  tipoBusqueda: 'cliente' | 'numero' = 'cliente';
  clientes: Cliente[] = [];
  clienteSeleccionado: number | null = null;
  numeroFactura: string = '';

  facturas: FacturaResultado[] = [];
  isLoading = false;
  error: string | null = null;
  busquedaRealizada = false; // Para mostrar el mensaje "No se encontraron resultados"

  constructor(private facturacionService: FacturacionService) {}

  ngOnInit(): void {
    // Cargar clientes para el dropdown de búsqueda
    this.cargarClientes();
  }

    private cargarClientes(): void {
    this.facturacionService.getClientes().subscribe({
      next: (data) => this.clientes = data,
      error: () => this.error = 'No se pudieron cargar los clientes.'
    });
  }

  onTipoBusquedaChange(): void {
    // La directiva [disabled] en el HTML maneja el DOM automáticamente.
    // Esta función puede usarse para limpiar los campos si es necesario.
    // Limpia los campos y resultados al cambiar el tipo de búsqueda para una mejor UX
    this.clienteSeleccionado = null;
    this.numeroFactura = '';
    this.facturas = [];
    this.busquedaRealizada = false;
    this.error = null;
    console.log('Tipo de búsqueda cambiado a:', this.tipoBusqueda);
  }

  buscar(): void {
    this.isLoading = true;
    this.busquedaRealizada = true;
    this.facturas = [];
    this.error = null;

    let busquedaObservable: Observable<FacturaResultado[]>;
    if (this.tipoBusqueda === 'cliente') {
      // Obtener el clienteID seleccionado y llamar al servicio de búsqueda por cliente
      if (!this.clienteSeleccionado) {
        this.error = 'Por favor, seleccione un cliente.';
        this.isLoading = false;
        return;
         }
      busquedaObservable = this.facturacionService.buscarFacturasPorCliente(this.clienteSeleccionado);
    } else {
      // Obtener el número de factura y llamar al servicio de búsqueda por número
      if (!this.numeroFactura.trim()) {
        this.error = 'Por favor, ingrese un número de factura.';
        this.isLoading = false;
        return;
    }
    // Asignar los resultados a una variable para mostrarlos en la tabla
    busquedaObservable = this.facturacionService.buscarFacturaPorNumero(this.numeroFactura.trim());
  }

   busquedaObservable.subscribe({
      next: (data) => {
        this.facturas = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
        this.error = 'Ocurrió un error al realizar la búsqueda.';
        this.isLoading = false;
      }
    });

  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FacturacionService } from '../../services/facturacion.service';
import { Cliente, Producto, DetalleFactura, FacturaParaCrear } from '../../models/facturacion.models';

@Component({
  selector: 'app-factura-nueva',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './factura-nueva.component.html',
  styleUrls: ['./factura-nueva.component.css']
})
export class FacturaNuevaComponent implements OnInit {
  clientes: Cliente[] = [];
  productos: Producto[] = [];
  detalles: DetalleFactura[] = [];

  factura = { clienteID: 0, numeroFactura: '' };

  subTotal = 0;
  impuestoPorcentaje = 0.19; // Valor por defecto
  valorImpuesto = 0;
  totalGeneral = 0;

  constructor(private facturacionService: FacturacionService) {}

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  cargarDatosIniciales(): void {
    this.facturacionService.getClientes().subscribe((data: Cliente[]) => {
      console.log(data);
      this.clientes = data;
    });

    this.facturacionService.getProductos().subscribe((data: Producto[]) => {
      this.productos = data;
    });

    this.facturacionService.getImpuestoPorcentaje().subscribe((data: { valor: string }) => {
      this.impuestoPorcentaje = parseFloat(data.valor);
    });
  }

  limpiarFormulario(): void {
    this.factura = { clienteID: 0, numeroFactura: '' };
    this.detalles = [];
    this.recalcularTotales();
  }

  agregarProducto(): void {
    this.detalles.push({ productoID: 0, cantidad: 1, precioUnitario: 0, total: 0 });
  }

  eliminarProducto(index: number): void {
    this.detalles.splice(index, 1);
    this.recalcularTotales();
  }

  onProductoChange(productoID: number, index: number): void {
    const productoSeleccionado = this.productos.find(p => p.productoID === +productoID);
    if (productoSeleccionado) {
      this.detalles[index].productoID = productoSeleccionado.productoID;
      this.detalles[index].precioUnitario = productoSeleccionado.precioActual;
      this.detalles[index].urlImagen = productoSeleccionado.urlImagen;
      this.recalcularTotales();
    }
  }

  recalcularTotales(): void {
    this.subTotal = this.detalles.reduce((acc, detalle) => {
        const totalLinea = detalle.cantidad * detalle.precioUnitario;
        detalle.total = totalLinea;
        return acc + totalLinea;
    }, 0);
    this.valorImpuesto = this.subTotal * this.impuestoPorcentaje;
    this.totalGeneral = this.subTotal + this.valorImpuesto;
  }

  guardarFactura(): void {
    const facturaAGuardar: FacturaParaCrear = {
      clienteID: +this.factura.clienteID,
      numeroFactura: this.factura.numeroFactura,
      totalFacturado: this.totalGeneral,
      detalles: this.detalles.map(d => ({
        productoID: d.productoID,
        cantidad: d.cantidad,
        precioUnitario: d.precioUnitario
      }))
    };

    // if (!facturaAGuardar.clienteID || !facturaAGuardar.numeroFactura || facturaAGuardar.detalles.length === 0) {
    if (!facturaAGuardar.clienteID || facturaAGuardar.detalles.length === 0) {
      alert('Por favor, complete todos los campos del encabezado y agregue al menos un producto.');
      return;
    }

    this.facturacionService.guardarFactura(facturaAGuardar).subscribe({
      next: (response: { facturaCreadaID: number }) => {
        alert(`Factura guardada con éxito. ID: ${response.facturaCreadaID}`);
        this.limpiarFormulario();
      },
       error: (err: any) => { // <-- AQUÍ ESTÁ LA CORRECCIÓN
        console.error('Error al guardar la factura:', err);
        alert('Ocurrió un error al guardar la factura.');
      }
    });
  }
}
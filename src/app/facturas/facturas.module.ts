import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// --- THIS IS THE FIX ---
import { FormsModule } from '@angular/forms'; // <-- 1. Import FormsModule

import { FacturaBusquedaComponent } from '../components/factura-busqueda/factura-busqueda.component';
// ... other component imports

@NgModule({
  declarations: [
    FacturaBusquedaComponent // Your component is declared here
  ],
  imports: [
    CommonModule,
    // --- THIS IS THE FIX ---
    FormsModule // <-- 2. Add FormsModule here
  ],
  exports: [
    FacturaBusquedaComponent // Often you'll export the component too
  ]
})
export class FacturasModule { }
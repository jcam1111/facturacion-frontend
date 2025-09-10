// Other imports (like BrowserModule, NgModule, etc.)
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

// --- STEP 1: IMPORT FormsModule ---
import { FormsModule } from '@angular/forms'; 
// ------------------------------------

import { AppComponent } from './app.component';
import { FacturaBusquedaComponent } from './components/factura-busqueda/factura-busqueda.component';
// ... other component imports

@NgModule({
  declarations: [
    AppComponent,
    FacturaBusquedaComponent // Your component is declared here
    // ... other components
  ],
  imports: [
    BrowserModule,
    // --- STEP 2: ADD FormsModule TO THE IMPORTS ARRAY ---
    FormsModule 
    // ----------------------------------------------------
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }


import { Routes } from '@angular/router';
import { FacturaNuevaComponent } from './components/factura-nueva/factura-nueva.component';
import { FacturaBusquedaComponent } from './components/factura-busqueda/factura-busqueda.component';

export const routes: Routes = [
    // Ruta para crear una nueva factura
    {
        path: 'nueva-factura',
        component: FacturaNuevaComponent,
        title: 'Nueva Factura'
    },
    // Ruta para buscar facturas existentes
    {
        path: 'buscar-factura',
        component: FacturaBusquedaComponent,
        title: 'Buscar Facturas'
    },
    // Ruta por defecto: redirige a 'nueva-factura' si no se especifica ninguna ruta
    {
        path: '',
        redirectTo: '/nueva-factura',
        pathMatch: 'full'
    },
    // Ruta comodín (wildcard) para páginas no encontradas: redirige a la página principal
    {
        path: '**',
        redirectTo: '/nueva-factura'
    }
];


// import { Routes } from '@angular/router';

// export const routes: Routes = [];

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';

// La configuración de la aplicación se define aquí
export const appConfig: ApplicationConfig = {
  // El array 'providers' es donde se configuran los servicios globales
  providers: [
    // 1. Configura el enrutador de Angular con las rutas definidas en app.routes.ts
    provideRouter(routes),

    provideHttpClient(withFetch()) ,
    // 2. Provee el servicio HttpClient para toda la aplicación.
    // Esto es NECESARIO para que tu FacturacionService pueda hacer llamadas a la API.
    // provideHttpClient(),

    // 3. (Opcional pero recomendado) Habilita el sistema de animaciones de Angular.
    provideAnimationsAsync()
  ]
};


// import { ApplicationConfig } from '@angular/core';
// import { provideRouter } from '@angular/router';

// import { routes } from './app.routes';
// import { provideClientHydration } from '@angular/platform-browser';

// export const appConfig: ApplicationConfig = {
//   providers: [provideRouter(routes), provideClientHydration()]
// };

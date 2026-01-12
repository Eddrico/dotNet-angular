// ============================================
// ARCHIVO: main.ts
// DESCRIPCIÓN: Punto de entrada de la aplicación Angular
// Este archivo inicia la aplicación y configura el módulo principal
// ============================================

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

// bootstrapApplication: Inicia la aplicación Angular
// Es la forma moderna de iniciar una app Angular (standalone components)
bootstrapApplication(AppComponent, {
  providers: [
    // provideHttpClient: Permite hacer peticiones HTTP a la API
    provideHttpClient(),
    // provideRouter: Configura el enrutamiento de la aplicación
    provideRouter(routes)
  ]
})
  .catch(err => console.error(err));


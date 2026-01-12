import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';

// ============================================
// COMPONENTE: AppComponent
// DESCRIPCIÓN: Componente raíz de la aplicación Angular
// Este es el componente principal que se carga cuando inicia la app
// ============================================

@Component({
  selector: 'app-root',
  standalone: true, // Standalone: no necesita un módulo NgModule
  imports: [
    CommonModule,      // Proporciona directivas comunes (ngIf, ngFor, etc.)
    RouterOutlet,      // Muestra el componente de la ruta actual
    NavbarComponent    // Componente de navegación
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular Demo - .NET + Angular + Azure';
}


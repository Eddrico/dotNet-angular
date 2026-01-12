import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

// ============================================
// COMPONENTE: NavbarComponent
// DESCRIPCIÓN: Barra de navegación de la aplicación
// ============================================

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.css",
})
export class NavbarComponent {
  // Propiedades del componente
  title = "Demo App";

  // Array de rutas para el menú de navegación
  navItems = [
    { path: "/products", label: "Productos" },
    { path: "/azure", label: "Azure Blob Storage" },
    { path: "/lifecycle", label: "Lifecycles Demo" },
    { path: "/parent-demo", label: "Parent-Child Demo" },
  ];
}

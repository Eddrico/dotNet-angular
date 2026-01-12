import { Routes } from "@angular/router";

// ============================================
// ARCHIVO: app.routes.ts
// DESCRIPCIÓN: Define las rutas de la aplicación
// Las rutas determinan qué componente se muestra según la URL
// ============================================

export const routes: Routes = [
  {
    path: "", // Ruta raíz (/)
    redirectTo: "/products", // Redirige a /products
    pathMatch: "full", // Coincidencia exacta
  },
  {
    path: "products", // Ruta: /products
    loadComponent: () =>
      // Carga el componente de forma lazy (solo cuando se necesita)
      import("./components/product-list/product-list.component").then(
        (m) => m.ProductListComponent
      ),
  },
  {
    path: "products/new", // Ruta: /products/new
    loadComponent: () =>
      import("./components/product-form/product-form.component").then(
        (m) => m.ProductFormComponent
      ),
  },
  {
    path: "products/edit/:id", // Ruta: /products/edit/1 (con parámetro :id)
    loadComponent: () =>
      import("./components/product-form/product-form.component").then(
        (m) => m.ProductFormComponent
      ),
  },
  {
    path: "azure", // Ruta: /azure
    loadComponent: () =>
      import("./components/azure-blob/azure-blob.component").then(
        (m) => m.AzureBlobComponent
      ),
  },
  {
    path: "lifecycle", // Ruta: /lifecycle
    loadComponent: () =>
      import("./components/lifecycle-demo/lifecycle-demo.component").then(
        (m) => m.LifecycleDemoComponent
      ),
  },
  {
    path: "parent-demo", // Ruta: /parent-demo
    loadComponent: () =>
      import("./components/parent-demo/parent-demo.component").then(
        (m) => m.ParentDemoComponent
      ),
  },
  {
    path: "**", // Ruta comodín: cualquier otra ruta
    redirectTo: "/products", // Redirige a /products (página 404)
  },
];

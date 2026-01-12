// ============================================
// MODELO: Product
// DESCRIPCIÓN: Interfaz TypeScript que representa un producto
// Los modelos definen la estructura de datos que se usa en la aplicación
// ============================================

export interface Product {
  id: number;                    // ID único del producto
  name: string;                  // Nombre del producto
  description: string;           // Descripción del producto
  price: number;                 // Precio (decimal)
  stock: number;                 // Cantidad en stock
  createdAt: string;             // Fecha de creación (ISO string)
}

// Interfaz para crear un nuevo producto (sin ID ni createdAt)
export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  stock: number;
}


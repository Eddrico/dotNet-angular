import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { ProductService } from "../../services/product.service";
import { Product } from "../../models/product.model";
import { CurrencyFormatPipe } from "../../pipes/currency-format.pipe";

// ============================================
// COMPONENTE: ProductListComponent
// DESCRIPCIÓN: Muestra la lista de productos
// ============================================

@Component({
  selector: "app-product-list",
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyFormatPipe],
  templateUrl: "./product-list.component.html",
  styleUrl: "./product-list.component.css",
})
export class ProductListComponent implements OnInit {
  // Array que almacena los productos
  products: Product[] = [];

  // Estado de carga
  loading = false;

  // Mensaje de error (si hay alguno)
  error: string | null = null;

  // Inyección de dependencias: Angular proporciona automáticamente
  // una instancia de ProductService
  constructor(private productService: ProductService) {}

  // ngOnInit: Se ejecuta cuando el componente se inicializa
  // Es el lugar ideal para cargar datos
  ngOnInit(): void {
    this.loadProducts();
  }

  // Carga los productos desde la API
  loadProducts(): void {
    this.loading = true;
    this.error = null;

    // subscribe: Se suscribe al Observable para recibir los datos
    this.productService.getProducts().subscribe({
      // next: Se ejecuta cuando los datos llegan exitosamente
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      // error: Se ejecuta si hay un error
      error: (err) => {
        console.error("Error al cargar productos:", err);
        this.error =
          "Error al cargar los productos. Asegúrate de que el backend esté corriendo.";
        this.loading = false;
      },
    });
  }

  // Elimina un producto
  deleteProduct(id: number): void {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        // Recargar la lista después de eliminar
        this.loadProducts();
      },
      error: (err) => {
        console.error("Error al eliminar producto:", err);
        alert("Error al eliminar el producto");
      },
    });
  }
}

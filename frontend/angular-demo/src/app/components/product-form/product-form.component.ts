import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

// ============================================
// COMPONENTE: ProductFormComponent
// DESCRIPCIÓN: Formulario para crear/editar productos
// ============================================

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  // FormGroup: Representa el formulario completo
  productForm: FormGroup;
  
  // Indica si estamos editando (true) o creando (false)
  isEditMode = false;
  
  // ID del producto (si estamos editando)
  productId: number | null = null;
  
  // Estado de carga
  loading = false;

  constructor(
    private fb: FormBuilder,              // FormBuilder: Facilita la creación de formularios
    private productService: ProductService,
    private router: Router,               // Router: Para navegar entre rutas
    private route: ActivatedRoute         // ActivatedRoute: Para obtener parámetros de la ruta
  ) {
    // Crear el formulario con validaciones
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(500)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    // Obtener el ID de la ruta (si existe)
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      // Estamos en modo edición
      this.isEditMode = true;
      this.productId = +id; // Convertir string a number
      this.loadProduct(this.productId);
    }
  }

  // Carga un producto para editarlo
  loadProduct(id: number): void {
    this.loading = true;
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        // Llenar el formulario con los datos del producto
        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar producto:', err);
        alert('Error al cargar el producto');
        this.router.navigate(['/products']);
      }
    });
  }

  // Maneja el envío del formulario
  onSubmit(): void {
    // Verificar si el formulario es válido
    if (this.productForm.invalid) {
      // Marcar todos los campos como "touched" para mostrar errores
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    const productData = this.productForm.value;

    if (this.isEditMode && this.productId) {
      // Actualizar producto existente
      this.productService.updateProduct(this.productId, productData).subscribe({
        next: () => {
          alert('Producto actualizado exitosamente');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error al actualizar producto:', err);
          alert('Error al actualizar el producto');
          this.loading = false;
        }
      });
    } else {
      // Crear nuevo producto
      this.productService.createProduct(productData).subscribe({
        next: () => {
          alert('Producto creado exitosamente');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error al crear producto:', err);
          alert('Error al crear el producto');
          this.loading = false;
        }
      });
    }
  }

  // Cancela y vuelve a la lista
  cancel(): void {
    this.router.navigate(['/products']);
  }

  // Helper para acceder fácilmente a los controles del formulario
  get f() {
    return this.productForm.controls;
  }
}


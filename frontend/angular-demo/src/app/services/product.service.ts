import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, CreateProductDto } from '../models/product.model';

// ============================================
// SERVICIO: ProductService
// DESCRIPCIÓN: Servicio para comunicarse con la API de productos
// Los servicios en Angular se usan para lógica compartida y comunicación HTTP
// ============================================

@Injectable({
  providedIn: 'root' // Singleton: una sola instancia para toda la app
})
export class ProductService {
  // URL base de la API .NET
  // Asegúrate de que el backend esté corriendo en este puerto
  private apiUrl = 'http://localhost:5000/api/products';

  // HttpClient: Servicio de Angular para hacer peticiones HTTP
  constructor(private http: HttpClient) { }

  // Obtiene todos los productos
  // Observable: Tipo de Angular para manejar datos asíncronos
  getProducts(): Observable<Product[]> {
    // GET /api/products
    return this.http.get<Product[]>(this.apiUrl);
  }

  // Obtiene un producto por su ID
  getProduct(id: number): Observable<Product> {
    // GET /api/products/{id}
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Crea un nuevo producto
  createProduct(product: CreateProductDto): Observable<Product> {
    // POST /api/products
    // Headers: Indica que enviamos JSON
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<Product>(this.apiUrl, product, { headers });
  }

  // Actualiza un producto existente
  updateProduct(id: number, product: CreateProductDto): Observable<void> {
    // PUT /api/products/{id}
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<void>(`${this.apiUrl}/${id}`, product, { headers });
  }

  // Elimina un producto
  deleteProduct(id: number): Observable<void> {
    // DELETE /api/products/{id}
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}


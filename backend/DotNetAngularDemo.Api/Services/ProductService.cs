using DotNetAngularDemo.Api.Data;
using DotNetAngularDemo.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace DotNetAngularDemo.Api.Services;

// ============================================
// SERVICIO: ProductService
// DESCRIPCIÓN: Implementa la lógica de negocio para productos
// Los servicios contienen la lógica de aplicación, separada de los controladores
// ============================================

public class ProductService : IProductService
{
    // DbContext: Representa una sesión con la base de datos
    private readonly AppDbContext _context;

    // Constructor: recibe el DbContext mediante inyección de dependencias
    public ProductService(AppDbContext context)
    {
        _context = context;
    }

    // Obtiene todos los productos de la base de datos
    public async Task<IEnumerable<Product>> GetAllProductsAsync()
    {
        // ToListAsync() ejecuta la consulta de forma asíncrona
        // await espera a que la operación termine antes de continuar
        return await _context.Products.ToListAsync();
    }

    // Busca un producto por su ID
    public async Task<Product?> GetProductByIdAsync(int id)
    {
        // FirstOrDefaultAsync() devuelve el primer elemento que coincida o null
        return await _context.Products.FirstOrDefaultAsync(p => p.Id == id);
    }

    // Crea un nuevo producto
    public async Task<Product> CreateProductAsync(Product product)
    {
        // Agregar el producto al contexto (aún no se guarda en la BD)
        _context.Products.Add(product);
        
        // SaveChangesAsync() guarda los cambios en la base de datos
        await _context.SaveChangesAsync();
        
        return product;
    }

    // Actualiza un producto existente
    public async Task<bool> UpdateProductAsync(Product product)
    {
        // Verificar si el producto existe
        var existingProduct = await _context.Products.FindAsync(product.Id);
        
        if (existingProduct == null)
        {
            return false; // Producto no encontrado
        }

        // Actualizar las propiedades
        existingProduct.Name = product.Name;
        existingProduct.Description = product.Description;
        existingProduct.Price = product.Price;
        existingProduct.Stock = product.Stock;

        // Marcar como modificado y guardar
        _context.Products.Update(existingProduct);
        await _context.SaveChangesAsync();
        
        return true;
    }

    // Elimina un producto
    public async Task<bool> DeleteProductAsync(int id)
    {
        var product = await _context.Products.FindAsync(id);
        
        if (product == null)
        {
            return false; // Producto no encontrado
        }

        // Eliminar el producto
        _context.Products.Remove(product);
        await _context.SaveChangesAsync();
        
        return true;
    }
}


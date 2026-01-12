using DotNetAngularDemo.Api.Models;

namespace DotNetAngularDemo.Api.Services;

// ============================================
// INTERFAZ: IProductService
// DESCRIPCIÓN: Define el contrato para las operaciones con productos
// Las interfaces definen QUÉ operaciones se pueden realizar, no CÓMO
// Esto permite cambiar la implementación sin afectar el código que la usa
// ============================================

public interface IProductService
{
    // Obtiene todos los productos
    Task<IEnumerable<Product>> GetAllProductsAsync();

    // Obtiene un producto por su ID
    Task<Product?> GetProductByIdAsync(int id);

    // Crea un nuevo producto
    Task<Product> CreateProductAsync(Product product);

    // Actualiza un producto existente
    Task<bool> UpdateProductAsync(Product product);

    // Elimina un producto
    Task<bool> DeleteProductAsync(int id);
}


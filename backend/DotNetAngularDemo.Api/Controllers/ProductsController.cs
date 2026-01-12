using DotNetAngularDemo.Api.Models;
using DotNetAngularDemo.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotNetAngularDemo.Api.Controllers;

// ============================================
// CONTROLADOR: ProductsController
// DESCRIPCIÓN: Maneja todas las peticiones HTTP relacionadas con productos
// Los controladores en ASP.NET Core procesan las peticiones HTTP y devuelven respuestas
// ============================================

[ApiController] // Indica que es un controlador de API
[Route("api/[controller]")] // Ruta base: /api/products
public class ProductsController : ControllerBase
{
    // Inyección de dependencias: el framework proporciona automáticamente
    // una instancia de IProductService cuando se crea el controlador
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    // GET /api/products
    // Obtiene todos los productos
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
    {
        var products = await _productService.GetAllProductsAsync();
        return Ok(products); // 200 OK
    }

    // GET /api/products/{id}
    // Obtiene un producto por su ID
    [HttpGet("{id}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        var product = await _productService.GetProductByIdAsync(id);

        if (product == null)
        {
            return NotFound($"Producto con ID {id} no encontrado"); // 404 Not Found
        }

        return Ok(product); // 200 OK
    }

    // POST /api/products
    // Crea un nuevo producto
    // [FromBody] indica que los datos vienen en el cuerpo de la petición (JSON)
    [HttpPost]
    public async Task<ActionResult<Product>> CreateProduct([FromBody] Product product)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState); // 400 Bad Request
        }

        var createdProduct = await _productService.CreateProductAsync(product);

        // 201 Created - se creó exitosamente
        // CreatedAtAction devuelve la URL del nuevo recurso
        return CreatedAtAction(nameof(GetProduct), new { id = createdProduct.Id }, createdProduct);
    }

    // PUT /api/products/{id}
    // Actualiza un producto existente
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(int id, [FromBody] Product product)
    {
        if (id != product.Id)
        {
            return BadRequest("El ID de la URL no coincide con el ID del producto");
        }

        var updated = await _productService.UpdateProductAsync(product);

        if (!updated)
        {
            return NotFound($"Producto con ID {id} no encontrado");
        }

        return NoContent(); // 204 No Content - actualización exitosa
    }

    // DELETE /api/products/{id}
    // Elimina un producto
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var deleted = await _productService.DeleteProductAsync(id);

        if (!deleted)
        {
            return NotFound($"Producto con ID {id} no encontrado");
        }

        return NoContent(); // 204 No Content - eliminación exitosa
    }
}


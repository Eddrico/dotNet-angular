using System.ComponentModel.DataAnnotations;

namespace DotNetAngularDemo.Api.Models;

// ============================================
// MODELO: Product
// DESCRIPCIÓN: Representa un producto en el sistema
// Los modelos son clases que representan la estructura de datos
// ============================================

public class Product
{
    // [Key] indica que esta propiedad es la clave primaria
    public int Id { get; set; }

    // [Required] indica que este campo es obligatorio
    // [StringLength] limita la longitud máxima del string
    [Required(ErrorMessage = "El nombre del producto es obligatorio")]
    [StringLength(100, ErrorMessage = "El nombre no puede exceder 100 caracteres")]
    public string Name { get; set; } = string.Empty;

    [StringLength(500, ErrorMessage = "La descripción no puede exceder 500 caracteres")]
    public string Description { get; set; } = string.Empty;

    // [Range] valida que el valor esté dentro de un rango específico
    [Required(ErrorMessage = "El precio es obligatorio")]
    [Range(0.01, 999999.99, ErrorMessage = "El precio debe estar entre 0.01 y 999999.99")]
    public decimal Price { get; set; }

    [Range(0, int.MaxValue, ErrorMessage = "El stock no puede ser negativo")]
    public int Stock { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}


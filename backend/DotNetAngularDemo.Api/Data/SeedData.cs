using DotNetAngularDemo.Api.Models;

namespace DotNetAngularDemo.Api.Data;

// ============================================
// CLASE: SeedData
// DESCRIPCIÓN: Inicializa la base de datos con datos de ejemplo
// Útil para desarrollo y pruebas
// ============================================

public static class SeedData
{
    public static void Initialize(AppDbContext context)
    {
        // Verificar si ya hay datos
        if (context.Products.Any())
        {
            return; // La base de datos ya tiene datos
        }

        // Crear productos de ejemplo
        var products = new Product[]
        {
            new Product
            {
                Id = 1,
                Name = "Laptop Dell XPS 15",
                Description = "Laptop de alto rendimiento con pantalla 4K",
                Price = 1299.99m,
                Stock = 10,
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 2,
                Name = "Mouse Logitech MX Master 3",
                Description = "Mouse inalámbrico ergonómico para productividad",
                Price = 99.99m,
                Stock = 25,
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 3,
                Name = "Teclado Mecánico Keychron K8",
                Description = "Teclado mecánico inalámbrico con switches Gateron",
                Price = 89.99m,
                Stock = 15,
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 4,
                Name = "Monitor LG UltraWide 34\"",
                Description = "Monitor curvo ultrawide 3440x1440",
                Price = 599.99m,
                Stock = 8,
                CreatedAt = DateTime.UtcNow
            }
        };

        // Agregar productos a la base de datos
        context.Products.AddRange(products);
        context.SaveChanges();

        Console.WriteLine("✅ Datos de ejemplo cargados en la base de datos");
    }
}


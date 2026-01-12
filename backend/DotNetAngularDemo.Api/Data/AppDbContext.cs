using DotNetAngularDemo.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace DotNetAngularDemo.Api.Data;

// ============================================
// CONTEXTO: AppDbContext
// DESCRIPCIÓN: Representa la sesión con la base de datos
// Entity Framework Core usa este contexto para interactuar con la BD
// ============================================

public class AppDbContext : DbContext
{
      // DbSet representa una tabla en la base de datos
      // Products será el nombre de la tabla
      public DbSet<Product> Products { get; set; }

      // Constructor que recibe las opciones de configuración
      public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
      {
      }

      // OnModelCreating: Se ejecuta cuando se crea el modelo de datos
      // Aquí puedes configurar relaciones, índices, etc.
      protected override void OnModelCreating(ModelBuilder modelBuilder)
      {
            base.OnModelCreating(modelBuilder);

            // Configurar el modelo Product
            modelBuilder.Entity<Product>(entity =>
            {
                  // Configurar la clave primaria
                  entity.HasKey(p => p.Id);

                  // Configurar propiedades
                  entity.Property(p => p.Name)
                    .IsRequired()
                    .HasMaxLength(100);

                  entity.Property(p => p.Description)
                    .HasMaxLength(500);

                  entity.Property(p => p.Price)
                    .HasPrecision(18, 2) // Precisión decimal (18 dígitos totales, 2 decimales)
                    .IsRequired();

                  entity.Property(p => p.Stock)
                    .IsRequired();

                  entity.Property(p => p.CreatedAt)
                    .IsRequired();
            });
      }
}


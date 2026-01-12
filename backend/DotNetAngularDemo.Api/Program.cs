using DotNetAngularDemo.Api.Data;
using DotNetAngularDemo.Api.Services;
using Microsoft.EntityFrameworkCore;

// ============================================
// ARCHIVO: Program.cs
// DESCRIPCIÓN: Punto de entrada de la aplicación .NET
// Este archivo configura todos los servicios y middleware de la aplicación
// ============================================

var builder = WebApplication.CreateBuilder(args);

// ============================================
// CONFIGURACIÓN DE SERVICIOS
// ============================================

// Agregar servicios al contenedor de inyección de dependencias
builder.Services.AddControllers();

// Configurar CORS (Cross-Origin Resource Sharing)
// Esto permite que nuestra aplicación Angular (que corre en otro puerto) 
// pueda hacer peticiones a esta API
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Puerto por defecto de Angular
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Configurar Entity Framework con base de datos en memoria
// En producción, usarías SQL Server, PostgreSQL, etc.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("DemoDb"));

// Registrar servicios personalizados
// AddScoped: Crea una nueva instancia por cada petición HTTP
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IAzureBlobService, AzureBlobService>();

// Configurar Swagger/OpenAPI para documentación de la API
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "DotNet Angular Demo API",
        Version = "v1",
        Description = "API de demostración para aprender .NET + Angular + Azure"
    });
});

// ============================================
// CONSTRUCCIÓN DE LA APLICACIÓN
// ============================================

var app = builder.Build();

// ============================================
// CONFIGURACIÓN DEL PIPELINE DE MIDDLEWARE
// El orden es importante aquí - se ejecutan en secuencia
// ============================================

// Si estamos en desarrollo, mostrar páginas de error detalladas
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Demo API v1");
        c.RoutePrefix = "swagger"; // Swagger en /swagger (estándar)
    });
}

// Habilitar CORS (debe estar antes de UseRouting)
app.UseCors("AllowAngularApp");

// Enrutamiento de peticiones
app.UseRouting();

// Autorización (si necesitas autenticación)
// app.UseAuthentication();
// app.UseAuthorization();

// Mapear controladores
app.MapControllers();

// ============================================
// INICIALIZACIÓN DE DATOS DE PRUEBA
// ============================================

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    SeedData.Initialize(context);
}

// ============================================
// INICIAR LA APLICACIÓN
// ============================================

Console.WriteLine("🚀 API iniciada en: http://localhost:5000");
Console.WriteLine("📚 Swagger disponible en: http://localhost:5000/swagger");

app.Run();


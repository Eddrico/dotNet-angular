# DotNet Angular Demo API

API REST desarrollada en ASP.NET Core para demostrar la integración entre .NET y Angular, incluyendo operaciones con Azure Blob Storage.

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Configuración](#configuración)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Endpoints de la API](#endpoints-de-la-api)
- [Arquitectura](#arquitectura)
- [Base de Datos](#base-de-datos)
- [Azure Blob Storage](#azure-blob-storage)
- [Swagger/OpenAPI](#swaggeropenapi)

## 🎯 Descripción General

Esta API REST proporciona funcionalidades para:

- **Gestión de Productos**: CRUD completo (Create, Read, Update, Delete)
- **Azure Blob Storage**: Operaciones de almacenamiento en la nube (listar contenedores, archivos y subir archivos)

La API está diseñada para trabajar en conjunto con una aplicación Angular frontend que se ejecuta en `http://localhost:4200`.

## 🛠 Tecnologías Utilizadas

- **.NET 10.0**: Framework principal
- **ASP.NET Core**: Para crear la API REST
- **Entity Framework Core 8.0**: ORM para acceso a datos
- **Entity Framework Core InMemory**: Base de datos en memoria para desarrollo
- **Azure.Storage.Blobs 12.19.1**: SDK para Azure Blob Storage
- **Swashbuckle.AspNetCore 6.5.0**: Generación automática de documentación Swagger/OpenAPI
- **CORS**: Para permitir peticiones desde el frontend Angular

## 📁 Estructura del Proyecto

```
DotNetAngularDemo.Api/
│
├── Controllers/              # Controladores HTTP (endpoints de la API)
│   ├── ProductsController.cs      # Endpoints para gestión de productos
│   └── AzureBlobController.cs     # Endpoints para Azure Blob Storage
│
├── Services/                 # Lógica de negocio
│   ├── IProductService.cs         # Interfaz del servicio de productos
│   ├── ProductService.cs          # Implementación del servicio de productos
│   ├── IAzureBlobService.cs       # Interfaz del servicio de Azure Blob
│   └── AzureBlobService.cs        # Implementación del servicio de Azure Blob
│
├── Models/                   # Modelos de datos (DTOs)
│   └── Product.cs                 # Modelo de Producto
│
├── Data/                     # Configuración de base de datos
│   ├── AppDbContext.cs            # Contexto de Entity Framework
│   └── SeedData.cs                # Datos iniciales de prueba
│
├── Properties/               # Configuración de la aplicación
│   └── launchSettings.json        # Configuración de ejecución
│
├── Program.cs                # Punto de entrada y configuración principal
├── appsettings.json          # Configuración de la aplicación
├── appsettings.Development.json  # Configuración para desarrollo
└── appsettings.Example.json      # Ejemplo de configuración
```

### Descripción de Carpetas

#### **Controllers/**

Los controladores manejan las peticiones HTTP y devuelven respuestas. Cada controlador:

- Define rutas mediante atributos `[Route]`
- Implementa métodos HTTP (GET, POST, PUT, DELETE)
- Valida datos de entrada
- Llama a los servicios para la lógica de negocio
- Retorna códigos de estado HTTP apropiados

#### **Services/**

Contiene la lógica de negocio separada de los controladores. Sigue el patrón de **Interfaz-Implementación**:

- Las interfaces definen los contratos (`IProductService`, `IAzureBlobService`)
- Las implementaciones contienen la lógica real
- Permite fácil testing y mantenimiento

#### **Models/**

Modelos de datos que representan las entidades del sistema. Incluyen:

- Validaciones mediante Data Annotations (`[Required]`, `[StringLength]`, etc.)
- Propiedades con tipos específicos
- Configuración para Entity Framework

#### **Data/**

- **AppDbContext**: Configuración de Entity Framework Core, define las tablas y sus relaciones
- **SeedData**: Inicializa datos de prueba al arrancar la aplicación

## ⚙️ Configuración

### Archivos de Configuración

#### `appsettings.json`

Configuración principal de la aplicación. Contiene:

- **Logging**: Niveles de log
- **AllowedHosts**: Hosts permitidos
- **ConnectionStrings**: Cadenas de conexión (Azure Storage)
- **AzureStorage**: Configuración específica de Azure

#### `appsettings.Development.json`

Configuración específica para el entorno de desarrollo. Se carga automáticamente cuando `ASPNETCORE_ENVIRONMENT=Development`.

#### `appsettings.Example.json`

Archivo de ejemplo que muestra cómo configurar la conexión a Azure Blob Storage.

### Configuración de Azure Blob Storage

Para usar Azure Blob Storage, necesitas:

1. **Crear una cuenta de almacenamiento en Azure Portal**
2. **Obtener la cadena de conexión**:
   - Ve a Azure Portal (portal.azure.com)
   - Navega a tu cuenta de almacenamiento
   - Ve a "Claves de acceso" en el menú lateral
   - Copia la "Cadena de conexión"
3. **Configurar en `appsettings.json`**:
   ```json
   {
     "ConnectionStrings": {
       "AzureStorage": "DefaultEndpointsProtocol=https;AccountName=TU_CUENTA;AccountKey=TU_CLAVE;EndpointSuffix=core.windows.net"
     },
     "AzureStorage": {
       "ConnectionString": "DefaultEndpointsProtocol=https;AccountName=TU_CUENTA;AccountKey=TU_CLAVE;EndpointSuffix=core.windows.net"
     }
   }
   ```

**Nota**: Si no configuras Azure Blob Storage, los endpoints de `/api/azureblob` retornarán errores, pero los endpoints de productos funcionarán normalmente.

## 🚀 Instalación y Ejecución

### Prerrequisitos

- [.NET SDK 10.0](https://dotnet.microsoft.com/download) o superior
- Visual Studio 2022, Visual Studio Code, o cualquier editor compatible

### Pasos para Ejecutar

1. **Navegar a la carpeta del proyecto**:

   ```bash
   cd backend/DotNetAngularDemo.Api
   ```

2. **Restaurar dependencias** (si es necesario):

   ```bash
   dotnet restore
   ```

3. **Ejecutar la aplicación**:

   ```bash
   dotnet run
   ```

4. **Acceder a la API**:
   - API: `http://localhost:5000`
   - Swagger UI: `http://localhost:5000/swagger`

### Configuración del Puerto

El puerto se configura en `Properties/launchSettings.json`. Por defecto:

- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001` (si está configurado)

## 📡 Endpoints de la API

### Productos (`/api/products`)

| Método | Endpoint             | Descripción                     | Body             |
| ------ | -------------------- | ------------------------------- | ---------------- |
| GET    | `/api/products`      | Obtiene todos los productos     | -                |
| GET    | `/api/products/{id}` | Obtiene un producto por ID      | -                |
| POST   | `/api/products`      | Crea un nuevo producto          | `Product` (JSON) |
| PUT    | `/api/products/{id}` | Actualiza un producto existente | `Product` (JSON) |
| DELETE | `/api/products/{id}` | Elimina un producto             | -                |

**Ejemplo de Product (JSON)**:

```json
{
  "id": 1,
  "name": "Laptop",
  "description": "Laptop de alta gama",
  "price": 1299.99,
  "stock": 10,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Azure Blob Storage (`/api/azureblob`)

| Método | Endpoint                               | Descripción                     | Parámetros                                     |
| ------ | -------------------------------------- | ------------------------------- | ---------------------------------------------- |
| GET    | `/api/azureblob/containers`            | Lista todos los contenedores    | -                                              |
| GET    | `/api/azureblob/files/{containerName}` | Lista archivos en un contenedor | `containerName` (path)                         |
| POST   | `/api/azureblob/upload`                | Sube un archivo                 | `file` (form-data), `containerName` (opcional) |

**Ejemplo de subida de archivo** (usando Postman o similar):

- Método: POST
- URL: `http://localhost:5000/api/azureblob/upload`
- Body: `form-data`
  - `file`: (seleccionar archivo)
  - `containerName`: `demo-container` (opcional, por defecto usa "demo-container")

## 🏗 Arquitectura

La aplicación sigue una arquitectura en capas:

```
┌─────────────────────────────────┐
│      Controllers (API Layer)    │  ← Maneja HTTP requests/responses
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│      Services (Business Logic)   │  ← Lógica de negocio
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│   Data/Models (Data Layer)      │  ← Acceso a datos y modelos
└─────────────────────────────────┘
```

### Patrones de Diseño Utilizados

1. **Dependency Injection (DI)**: Los servicios se inyectan en los controladores mediante el contenedor de DI de ASP.NET Core
2. **Repository Pattern**: Los servicios actúan como repositorios, separando la lógica de acceso a datos
3. **Interface Segregation**: Cada servicio tiene su interfaz, permitiendo fácil testing y mantenimiento

### Inyección de Dependencias

Los servicios se registran en `Program.cs`:

```csharp
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IAzureBlobService, AzureBlobService>();
```

- **AddScoped**: Crea una nueva instancia por cada petición HTTP (recomendado para servicios)

## 💾 Base de Datos

### Entity Framework Core InMemory

La aplicación utiliza **Entity Framework Core InMemory** para desarrollo:

- No requiere instalación de SQL Server
- Los datos se almacenan en memoria (se pierden al reiniciar)
- Ideal para desarrollo y pruebas

### Modelo de Datos

**Product**:

- `Id` (int): Clave primaria
- `Name` (string, max 100): Nombre del producto
- `Description` (string, max 500): Descripción
- `Price` (decimal, 18,2): Precio
- `Stock` (int): Cantidad en stock
- `CreatedAt` (DateTime): Fecha de creación

### Migración a Base de Datos Real

Para usar SQL Server en producción, modifica `Program.cs`:

```csharp
// Reemplazar:
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("DemoDb"));

// Por:
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));
```

Y agrega la cadena de conexión en `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=DemoDb;Trusted_Connection=True;"
  }
}
```

## ☁️ Azure Blob Storage

### Configuración

El servicio de Azure Blob Storage se configura en `appsettings.json` con la cadena de conexión.

### Funcionalidades

- **Listar Contenedores**: Obtiene todos los contenedores en la cuenta de almacenamiento
- **Listar Archivos**: Obtiene todos los archivos en un contenedor específico
- **Subir Archivos**: Sube archivos a un contenedor (crea el contenedor si no existe)

### Manejo de Errores

Si Azure Blob Storage no está configurado correctamente:

- Los endpoints retornarán `500 Internal Server Error`
- El mensaje de error indicará que se verifique la configuración

## 📚 Swagger/OpenAPI

La API incluye documentación automática mediante Swagger:

- **URL**: `http://localhost:5000/swagger`
- **Disponible solo en desarrollo** (configurado en `Program.cs`)

Swagger permite:

- Ver todos los endpoints disponibles
- Probar los endpoints directamente desde el navegador
- Ver los modelos de datos
- Ver ejemplos de requests y responses

## 🔒 CORS (Cross-Origin Resource Sharing)

La API está configurada para aceptar peticiones desde:

- **Origen**: `http://localhost:4200` (puerto por defecto de Angular)
- **Métodos**: Todos (`AllowAnyMethod`)
- **Headers**: Todos (`AllowAnyHeader`)
- **Credentials**: Permitidos (`AllowCredentials`)

Para cambiar el origen permitido, modifica `Program.cs`:

```csharp
policy.WithOrigins("http://localhost:4200") // Cambiar aquí
```

## 🧪 Testing

### Probar con Swagger

1. Ejecuta la aplicación
2. Navega a `http://localhost:5000/swagger`
3. Expande cualquier endpoint
4. Haz clic en "Try it out"
5. Completa los parámetros y haz clic en "Execute"

### Probar con Postman/Thunder Client

Importa la colección desde Swagger:

1. En Swagger, haz clic en el botón de exportar
2. Copia la URL de OpenAPI JSON
3. Importa en Postman o Thunder Client

## 📝 Notas Adicionales

- **Logging**: Los logs se configuran en `appsettings.json`. En desarrollo, se muestran logs detallados.
- **Validación**: Los modelos usan Data Annotations para validación automática.
- **Códigos de Estado HTTP**:
  - `200 OK`: Operación exitosa
  - `201 Created`: Recurso creado exitosamente
  - `204 No Content`: Operación exitosa sin contenido
  - `400 Bad Request`: Datos inválidos
  - `404 Not Found`: Recurso no encontrado
  - `500 Internal Server Error`: Error del servidor

## 🔗 Integración con Frontend Angular

Esta API está diseñada para trabajar con el frontend Angular en:

- `frontend/angular-demo/`

El frontend se comunica con esta API mediante el servicio `ProductService` y `AzureBlobService` en Angular.

## 📞 Soporte

Para más información sobre la estructura del proyecto completo, consulta:

- `README.md` (raíz del proyecto)
- `PROJECT_STRUCTURE.md` (raíz del proyecto)
- `SETUP.md` (raíz del proyecto)

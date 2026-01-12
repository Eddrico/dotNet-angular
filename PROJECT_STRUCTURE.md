# Estructura del Proyecto - Explicación Detallada

Este documento explica la estructura completa del proyecto y el propósito de cada archivo y carpeta.

## 📂 Estructura General

```
dotNet+angular/
├── backend/                    # Código del servidor (.NET)
│   └── DotNetAngularDemo.Api/ # Proyecto principal de la API
├── frontend/                   # Código del cliente (Angular)
│   └── angular-demo/          # Proyecto Angular
├── README.md                   # Documentación principal
├── SETUP.md                    # Guía de configuración rápida
└── .gitignore                  # Archivos ignorados por Git
```

## 🔷 Backend (.NET Core Web API)

### 📁 DotNetAngularDemo.Api/

#### 📄 Program.cs
**Propósito:** Punto de entrada de la aplicación .NET
- Configura todos los servicios (CORS, Entity Framework, Swagger)
- Define el pipeline de middleware
- Inicializa la aplicación

#### 📁 Controllers/
**Propósito:** Manejan las peticiones HTTP

- **ProductsController.cs**
  - `GET /api/products` - Lista todos los productos
  - `GET /api/products/{id}` - Obtiene un producto por ID
  - `POST /api/products` - Crea un nuevo producto
  - `PUT /api/products/{id}` - Actualiza un producto
  - `DELETE /api/products/{id}` - Elimina un producto

- **AzureBlobController.cs**
  - `GET /api/azureblob/containers` - Lista contenedores
  - `GET /api/azureblob/files/{containerName}` - Lista archivos
  - `POST /api/azureblob/upload` - Sube un archivo

#### 📁 Models/
**Propósito:** Definen la estructura de datos

- **Product.cs**
  - Modelo que representa un producto
  - Incluye validaciones con Data Annotations
  - Propiedades: Id, Name, Description, Price, Stock, CreatedAt

#### 📁 Services/
**Propósito:** Contienen la lógica de negocio

- **IProductService.cs** / **ProductService.cs**
  - Interfaz y implementación para operaciones con productos
  - Métodos: GetAllProductsAsync, GetProductByIdAsync, CreateProductAsync, etc.

- **IAzureBlobService.cs** / **AzureBlobService.cs**
  - Interfaz y implementación para Azure Blob Storage
  - Métodos: ListContainersAsync, ListFilesAsync, UploadFileAsync

#### 📁 Data/
**Propósito:** Acceso a datos

- **AppDbContext.cs**
  - Contexto de Entity Framework Core
  - Define la conexión con la base de datos
  - Configura el modelo de datos

- **SeedData.cs**
  - Inicializa la base de datos con datos de ejemplo
  - Se ejecuta al iniciar la aplicación

#### 📄 appsettings.json
**Propósito:** Configuración de la aplicación
- Cadenas de conexión
- Configuración de logging
- Configuración de Azure Storage

#### 📄 DotNetAngularDemo.Api.csproj
**Propósito:** Archivo de proyecto .NET
- Define las dependencias (NuGet packages)
- Configuración del framework objetivo (.NET 8.0)

## 🔶 Frontend (Angular)

### 📁 angular-demo/

#### 📁 src/

##### 📄 main.ts
**Propósito:** Punto de entrada de Angular
- Inicia la aplicación
- Configura los providers (HttpClient, Router)

##### 📁 app/

###### 📄 app.component.ts/html/css
**Propósito:** Componente raíz de la aplicación
- Estructura principal de la app
- Incluye el navbar y el router-outlet

###### 📄 app.routes.ts
**Propósito:** Define las rutas de la aplicación
- `/products` → ProductListComponent
- `/products/new` → ProductFormComponent (crear)
- `/products/edit/:id` → ProductFormComponent (editar)
- `/azure` → AzureBlobComponent

###### 📁 components/
**Propósito:** Componentes de UI

- **navbar/**
  - Barra de navegación superior
  - Enlaces a las diferentes secciones

- **product-list/**
  - Muestra la lista de productos en una tabla
  - Permite eliminar productos
  - Botón para crear nuevo producto

- **product-form/**
  - Formulario para crear/editar productos
  - Validaciones en tiempo real
  - Maneja tanto creación como edición

- **azure-blob/**
  - Interfaz para Azure Blob Storage
  - Lista contenedores y archivos
  - Permite subir archivos

###### 📁 services/
**Propósito:** Servicios para comunicación con la API

- **product.service.ts**
  - Métodos HTTP para productos
  - GET, POST, PUT, DELETE

- **azure-blob.service.ts**
  - Métodos HTTP para Azure Blob Storage
  - Listar contenedores, archivos, subir archivos

###### 📁 models/
**Propósito:** Interfaces TypeScript

- **product.model.ts**
  - Interface Product
  - Interface CreateProductDto

##### 📄 styles.css
**Propósito:** Estilos globales de la aplicación

##### 📄 index.html
**Propósito:** HTML principal
- Contiene el elemento `<app-root>` donde Angular renderiza la app

#### 📄 package.json
**Propósito:** Dependencias y scripts npm
- Lista todas las dependencias de Angular
- Scripts: start, build, test

#### 📄 angular.json
**Propósito:** Configuración de Angular CLI
- Configuración de build
- Configuración de servidor de desarrollo

#### 📄 tsconfig.json
**Propósito:** Configuración de TypeScript
- Opciones del compilador
- Configuración de Angular

## 🔄 Flujo de Datos

### Crear un Producto (Ejemplo)

1. **Usuario** llena el formulario en `ProductFormComponent`
2. **Component** llama a `productService.createProduct()`
3. **Service** hace petición HTTP POST a `/api/products`
4. **Backend Controller** (`ProductsController`) recibe la petición
5. **Controller** llama a `productService.CreateProductAsync()`
6. **Service** guarda en la base de datos usando `AppDbContext`
7. **Service** devuelve el producto creado
8. **Controller** devuelve respuesta HTTP 201 Created
9. **Frontend Service** recibe la respuesta
10. **Component** muestra mensaje de éxito y redirige

## 🎯 Conceptos Clave por Carpeta

### Backend

- **Controllers**: "¿Qué endpoints expone la API?"
- **Services**: "¿Cómo se procesan los datos?"
- **Models**: "¿Qué datos maneja la aplicación?"
- **Data**: "¿Cómo se guardan/obtienen los datos?"

### Frontend

- **Components**: "¿Qué se muestra al usuario?"
- **Services**: "¿Cómo se comunica con el backend?"
- **Models**: "¿Qué estructura tienen los datos?"
- **Routes**: "¿Qué página mostrar según la URL?"

## 📝 Archivos de Configuración

- **.gitignore**: Archivos que Git no debe rastrear
- **README.md**: Documentación principal del proyecto
- **SETUP.md**: Guía paso a paso para configurar el proyecto
- **appsettings.json**: Configuración del backend
- **package.json**: Dependencias del frontend

## 🔍 Dónde Buscar Código Específico

- **¿Dónde está la lógica de crear un producto?**
  - Backend: `Services/ProductService.cs` → `CreateProductAsync()`
  - Frontend: `services/product.service.ts` → `createProduct()`

- **¿Dónde está la validación del formulario?**
  - Frontend: `components/product-form/product-form.component.ts`

- **¿Dónde se configura CORS?**
  - Backend: `Program.cs` → `AddCors()`

- **¿Dónde se define la estructura de Product?**
  - Backend: `Models/Product.cs`
  - Frontend: `models/product.model.ts`

- **¿Dónde está la integración con Azure?**
  - Backend: `Services/AzureBlobService.cs`
  - Frontend: `services/azure-blob.service.ts`

## 💡 Tips para Navegar el Código

1. **Empieza por los Controllers** para entender qué hace la API
2. **Sigue a los Services** para ver la lógica de negocio
3. **Revisa los Models** para entender la estructura de datos
4. **En el frontend, empieza por los Components** para ver la UI
5. **Revisa los Services** para ver cómo se comunica con el backend

---

Esta estructura sigue las mejores prácticas de ambos frameworks y facilita el mantenimiento y escalabilidad del proyecto.


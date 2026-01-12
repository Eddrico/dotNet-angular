# Proyecto Demo: .NET + Angular + Azure Developer

Este es un proyecto educativo que demuestra cómo integrar **.NET Core Web API**, **Angular** y **Azure Developer Services**. El proyecto está diseñado para aprendizaje, con comentarios explicativos en todo el código.

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Funcionalidades](#funcionalidades)
- [Arquitectura](#arquitectura)
- [Azure Configuration](#azure-configuration)

## 📖 Descripción

Este proyecto es una aplicación web completa que incluye:

- **Backend (.NET Core)**: API RESTful para gestionar productos y operaciones con Azure Blob Storage
- **Frontend (Angular)**: Interfaz de usuario moderna y responsiva
- **Azure Integration**: Integración con Azure Blob Storage para almacenamiento de archivos

## 📁 Estructura del Proyecto

```
dotNet+angular/
├── backend/
│   └── DotNetAngularDemo.Api/
│       ├── Controllers/          # Controladores de la API
│       ├── Models/               # Modelos de datos
│       ├── Services/             # Lógica de negocio
│       ├── Data/                 # Contexto de base de datos
│       └── Program.cs            # Punto de entrada
├── frontend/
│   └── angular-demo/
│       └── src/
│           └── app/
│               ├── components/    # Componentes Angular
│               ├── services/      # Servicios Angular
│               └── models/       # Modelos TypeScript
└── README.md
```

## 🛠 Tecnologías Utilizadas

### Backend (.NET)
- **.NET 8.0**: Framework principal
- **ASP.NET Core Web API**: Para crear la API REST
- **Entity Framework Core**: ORM para acceso a datos
- **Azure.Storage.Blobs**: SDK para Azure Blob Storage
- **Swagger/OpenAPI**: Documentación de la API

### Frontend (Angular)
- **Angular 17**: Framework frontend
- **TypeScript**: Lenguaje de programación
- **RxJS**: Para programación reactiva
- **Angular Router**: Para navegación
- **Reactive Forms**: Para formularios

### Azure
- **Azure Blob Storage**: Almacenamiento de archivos en la nube

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

1. **.NET 8.0 SDK** - [Descargar](https://dotnet.microsoft.com/download)
2. **Node.js 18+** y **npm** - [Descargar](https://nodejs.org/)
3. **Angular CLI** - Instalar con: `npm install -g @angular/cli`
4. **Cuenta de Azure** (opcional, para usar Azure Blob Storage)

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd dotNet+angular
```

### 2. Instalar dependencias del Backend

```bash
cd backend/DotNetAngularDemo.Api
dotnet restore
```

### 3. Instalar dependencias del Frontend

```bash
cd ../../frontend/angular-demo
npm install
```

## ⚙️ Configuración

### Backend - Azure Blob Storage

1. Crea una cuenta de almacenamiento en [Azure Portal](https://portal.azure.com)
2. Obtén la cadena de conexión desde "Claves de acceso"
3. Edita `backend/DotNetAngularDemo.Api/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "AzureStorage": "DefaultEndpointsProtocol=https;AccountName=TU_CUENTA;AccountKey=TU_CLAVE;EndpointSuffix=core.windows.net"
  }
}
```

## ▶️ Ejecución

### Backend (.NET API)

```bash
cd backend/DotNetAngularDemo.Api
dotnet run
```

La API estará disponible en:
- **API**: http://localhost:5000
- **Swagger**: http://localhost:5000/swagger

### Frontend (Angular)

En una nueva terminal:

```bash
cd frontend/angular-demo
ng serve
```

La aplicación Angular estará disponible en:
- **Frontend**: http://localhost:4200

## ✨ Funcionalidades

### Gestión de Productos
- ✅ Listar todos los productos
- ✅ Ver detalles de un producto
- ✅ Crear nuevo producto
- ✅ Editar producto existente
- ✅ Eliminar producto

### Azure Blob Storage
- ✅ Listar contenedores
- ✅ Listar archivos en un contenedor
- ✅ Subir archivos a Azure Blob Storage

## 🏗 Arquitectura

### Backend (ASP.NET Core)

```
┌─────────────┐
│ Controllers │  ← Reciben peticiones HTTP
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Services   │  ← Lógica de negocio
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Models    │  ← Estructura de datos
└─────────────┘
```

**Flujo de una petición:**
1. Cliente (Angular) hace petición HTTP
2. Controller recibe la petición
3. Controller llama al Service
4. Service interactúa con la base de datos o Azure
5. Service devuelve resultado al Controller
6. Controller devuelve respuesta HTTP al cliente

### Frontend (Angular)

```
┌──────────────┐
│  Components  │  ← Interfaz de usuario
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Services   │  ← Comunicación con API
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Models     │  ← Estructura de datos TypeScript
└──────────────┘
```

**Flujo de datos:**
1. Usuario interactúa con el Component
2. Component llama al Service
3. Service hace petición HTTP a la API
4. Service recibe respuesta y la convierte a Model
5. Component muestra los datos en el template

## ☁️ Azure Configuration

### Crear cuenta de Azure Storage

1. Ve a [Azure Portal](https://portal.azure.com)
2. Crea un nuevo recurso → "Storage account"
3. Completa el formulario:
   - **Nombre**: `tu-cuenta-storage`
   - **Región**: Elige la más cercana
   - **Rendimiento**: Estándar
   - **Redundancia**: LRS (Local Redundant Storage)
4. Crea el recurso
5. Ve a "Claves de acceso" y copia la "Cadena de conexión"
6. Pégala en `appsettings.json`

### Conceptos de Azure Blob Storage

- **Storage Account**: Tu cuenta de almacenamiento en Azure
- **Container**: Similar a una carpeta, organiza los blobs
- **Blob**: Un archivo almacenado en Azure

## 📚 Conceptos Clave Explicados

### Backend

- **Controllers**: Manejan las peticiones HTTP y devuelven respuestas
- **Services**: Contienen la lógica de negocio
- **Models**: Definen la estructura de datos
- **DbContext**: Representa la sesión con la base de datos
- **Dependency Injection**: El framework proporciona automáticamente las dependencias

### Frontend

- **Components**: Bloques de UI reutilizables
- **Services**: Lógica compartida y comunicación HTTP
- **Models/Interfaces**: Definen tipos TypeScript
- **Routing**: Navegación entre páginas
- **Observables**: Manejo de datos asíncronos

## 🐛 Solución de Problemas

### Error: CORS
Si ves errores de CORS, verifica que:
- El backend tenga CORS configurado en `Program.cs`
- La URL del frontend esté en la lista de orígenes permitidos

### Error: Azure Connection
Si Azure Blob Storage no funciona:
- Verifica que la cadena de conexión esté correcta
- Asegúrate de que la cuenta de almacenamiento esté activa
- Revisa los logs en la consola del backend

### Error: API no responde
- Verifica que el backend esté corriendo en el puerto 5000
- Revisa la URL en `product.service.ts` y `azure-blob.service.ts`

## 📝 Notas Adicionales

- Este proyecto usa una base de datos **en memoria** para simplificar. En producción, usarías SQL Server, PostgreSQL, etc.
- Los comentarios en el código están en español para facilitar el aprendizaje
- Este es un proyecto educativo - no está optimizado para producción

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de:
- Agregar nuevas funcionalidades
- Mejorar los comentarios
- Corregir errores
- Agregar más ejemplos

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

**¡Disfruta aprendiendo! 🚀**


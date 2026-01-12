# Guía de Configuración Rápida

Esta guía te ayudará a configurar y ejecutar el proyecto paso a paso.

## 🚀 Inicio Rápido

### Paso 1: Verificar Instalaciones

Asegúrate de tener instalado:

```bash
# Verificar .NET
dotnet --version
# Debe mostrar: 8.0.x o superior

# Verificar Node.js
node --version
# Debe mostrar: v18.x.x o superior

# Verificar npm
npm --version

# Instalar Angular CLI (si no lo tienes)
npm install -g @angular/cli
```

### Paso 2: Configurar el Backend

```bash
# Navegar al directorio del backend
cd backend/DotNetAngularDemo.Api

# Restaurar paquetes NuGet
dotnet restore

# (Opcional) Configurar Azure Storage
# Edita appsettings.json y agrega tu cadena de conexión de Azure
```

### Paso 3: Configurar el Frontend

```bash
# Navegar al directorio del frontend
cd ../../frontend/angular-demo

# Instalar dependencias npm
npm install
```

### Paso 4: Ejecutar el Proyecto

**Terminal 1 - Backend:**
```bash
cd backend/DotNetAngularDemo.Api
dotnet run
```

Deberías ver:
```
🚀 API iniciada en: http://localhost:5000
📚 Swagger disponible en: http://localhost:5000/swagger
```

**Terminal 2 - Frontend:**
```bash
cd frontend/angular-demo
ng serve
```

Deberías ver:
```
✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

### Paso 5: Abrir en el Navegador

1. Abre http://localhost:4200 para ver la aplicación Angular
2. Abre http://localhost:5000/swagger para ver la documentación de la API

## ⚙️ Configuración de Azure (Opcional)

Si quieres usar Azure Blob Storage:

1. **Crear cuenta de almacenamiento:**
   - Ve a https://portal.azure.com
   - Crea un nuevo recurso "Storage account"
   - Elige un nombre único (ej: `mi-demo-storage`)

2. **Obtener cadena de conexión:**
   - En el portal, ve a tu cuenta de almacenamiento
   - Menú izquierdo → "Seguridad + redes" → "Claves de acceso"
   - Copia la "Cadena de conexión" de `key1`

3. **Configurar en el proyecto:**
   - Edita `backend/DotNetAngularDemo.Api/appsettings.json`
   - Reemplaza `YOUR_AZURE_STORAGE_CONNECTION_STRING_HERE` con tu cadena de conexión

```json
{
  "ConnectionStrings": {
    "AzureStorage": "DefaultEndpointsProtocol=https;AccountName=..."
  }
}
```

4. **Reiniciar el backend** para que tome los cambios

## 🧪 Probar la Aplicación

### Probar la API directamente (Swagger)

1. Ve a http://localhost:5000/swagger
2. Prueba los endpoints:
   - `GET /api/products` - Ver todos los productos
   - `POST /api/products` - Crear un producto
   - `GET /api/products/{id}` - Ver un producto específico

### Probar desde Angular

1. Ve a http://localhost:4200
2. Navega a "Productos" en el menú
3. Prueba:
   - Ver la lista de productos
   - Crear un nuevo producto
   - Editar un producto existente
   - Eliminar un producto

### Probar Azure Blob Storage

1. Configura Azure Storage (ver arriba)
2. Ve a "Azure Blob Storage" en el menú
3. Prueba:
   - Ver contenedores
   - Ver archivos en un contenedor
   - Subir un archivo

## 🐛 Problemas Comunes

### Error: "Cannot find module '@angular/core'"
**Solución:** Ejecuta `npm install` en el directorio `frontend/angular-demo`

### Error: "Failed to load resource: net::ERR_CONNECTION_REFUSED"
**Solución:** Asegúrate de que el backend esté corriendo en el puerto 5000

### Error: CORS en el navegador
**Solución:** Verifica que CORS esté configurado en `Program.cs` del backend

### Error: Azure Storage no funciona
**Solución:** 
- Verifica que la cadena de conexión sea correcta
- Asegúrate de que la cuenta de almacenamiento esté activa
- Revisa los logs en la consola del backend

## 📚 Próximos Pasos

Una vez que tengas el proyecto funcionando:

1. **Explora el código:** Lee los comentarios en los archivos para entender cómo funciona
2. **Modifica algo:** Intenta agregar un nuevo campo al modelo Product
3. **Experimenta:** Agrega nuevas funcionalidades o endpoints
4. **Lee la documentación:** Consulta el README.md para más detalles

## 💡 Consejos

- Usa Swagger para probar la API sin necesidad del frontend
- Revisa la consola del navegador (F12) para ver errores
- Revisa los logs del backend en la terminal
- Los comentarios en el código explican cada parte importante

¡Disfruta aprendiendo! 🎉


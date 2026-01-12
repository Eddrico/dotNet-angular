using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;

namespace DotNetAngularDemo.Api.Services;

// ============================================
// SERVICIO: AzureBlobService
// DESCRIPCIÓN: Implementa operaciones con Azure Blob Storage
// 
// CONFIGURACIÓN NECESARIA:
// 1. Crea una cuenta de almacenamiento en Azure Portal
// 2. Obtén la cadena de conexión
// 3. Configúrala en appsettings.json o como variable de entorno:
//    "AzureStorage:ConnectionString": "DefaultEndpointsProtocol=https;AccountName=..."
// ============================================

public class AzureBlobService : IAzureBlobService
{
    private readonly BlobServiceClient _blobServiceClient;
    private readonly ILogger<AzureBlobService> _logger;

    public AzureBlobService(IConfiguration configuration, ILogger<AzureBlobService> logger)
    {
        _logger = logger;
        
        // Obtener la cadena de conexión desde la configuración
        var connectionString = configuration.GetConnectionString("AzureStorage") 
            ?? configuration["AzureStorage:ConnectionString"];

        if (string.IsNullOrEmpty(connectionString))
        {
            _logger.LogWarning("⚠️ Azure Storage connection string no configurada. " +
                             "Configura 'AzureStorage:ConnectionString' en appsettings.json");
        }

        // Crear el cliente de Azure Blob Storage
        _blobServiceClient = new BlobServiceClient(connectionString);
    }

    // Lista todos los contenedores (equivalente a "carpetas" en Azure Storage)
    public async Task<IEnumerable<string>> ListContainersAsync()
    {
        try
        {
            var containers = new List<string>();

            // Iterar sobre todos los contenedores
            await foreach (var containerItem in _blobServiceClient.GetBlobContainersAsync())
            {
                containers.Add(containerItem.Name);
            }

            return containers;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al listar contenedores");
            throw;
        }
    }

    // Lista todos los archivos (blobs) en un contenedor
    public async Task<IEnumerable<string>> ListFilesAsync(string containerName)
    {
        try
        {
            // Obtener el cliente del contenedor
            var containerClient = _blobServiceClient.GetBlobContainerClient(containerName);

            // Crear el contenedor si no existe (solo para demo)
            await containerClient.CreateIfNotExistsAsync(PublicAccessType.Blob);

            var files = new List<string>();

            // Iterar sobre todos los blobs en el contenedor
            await foreach (var blobItem in containerClient.GetBlobsAsync())
            {
                files.Add(blobItem.Name);
            }

            return files;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al listar archivos del contenedor {ContainerName}", containerName);
            throw;
        }
    }

    // Sube un archivo a Azure Blob Storage
    public async Task<string> UploadFileAsync(Stream fileStream, string fileName, string containerName)
    {
        try
        {
            // Obtener el cliente del contenedor
            var containerClient = _blobServiceClient.GetBlobContainerClient(containerName);

            // Crear el contenedor si no existe
            await containerClient.CreateIfNotExistsAsync(PublicAccessType.Blob);

            // Obtener el cliente del blob (archivo)
            var blobClient = containerClient.GetBlobClient(fileName);

            // Subir el archivo
            await blobClient.UploadAsync(fileStream, overwrite: true);

            _logger.LogInformation("✅ Archivo {FileName} subido exitosamente al contenedor {ContainerName}", 
                fileName, containerName);

            return fileName;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al subir archivo {FileName}", fileName);
            throw;
        }
    }
}


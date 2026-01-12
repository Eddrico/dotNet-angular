namespace DotNetAngularDemo.Api.Services;

// ============================================
// INTERFAZ: IAzureBlobService
// DESCRIPCIÓN: Define operaciones para trabajar con Azure Blob Storage
// Azure Blob Storage es un servicio de almacenamiento de objetos en la nube de Microsoft
// ============================================

public interface IAzureBlobService
{
    // Lista todos los contenedores en la cuenta de almacenamiento
    Task<IEnumerable<string>> ListContainersAsync();

    // Lista todos los archivos en un contenedor específico
    Task<IEnumerable<string>> ListFilesAsync(string containerName);

    // Sube un archivo a Azure Blob Storage
    Task<string> UploadFileAsync(Stream fileStream, string fileName, string containerName);
}


using DotNetAngularDemo.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotNetAngularDemo.Api.Controllers;

// ============================================
// CONTROLADOR: AzureBlobController
// DESCRIPCIÓN: Maneja operaciones con Azure Blob Storage
// Azure Blob Storage es un servicio de almacenamiento de objetos en la nube
// ============================================

[ApiController]
[Route("api/[controller]")]
public class AzureBlobController : ControllerBase
{
    private readonly IAzureBlobService _blobService;
    private readonly ILogger<AzureBlobController> _logger;

    public AzureBlobController(IAzureBlobService blobService, ILogger<AzureBlobController> logger)
    {
        _blobService = blobService;
        _logger = logger;
    }

    // GET /api/azureblob/containers
    // Obtiene la lista de contenedores en Azure Blob Storage
    [HttpGet("containers")]
    public async Task<ActionResult<IEnumerable<string>>> GetContainers()
    {
        try
        {
            var containers = await _blobService.ListContainersAsync();
            return Ok(containers);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener contenedores");
            return StatusCode(500, "Error al conectar con Azure Blob Storage. Verifica la configuración.");
        }
    }

    // GET /api/azureblob/files/{containerName}
    // Obtiene la lista de archivos en un contenedor específico
    [HttpGet("files/{containerName}")]
    public async Task<ActionResult<IEnumerable<string>>> GetFiles(string containerName)
    {
        try
        {
            var files = await _blobService.ListFilesAsync(containerName);
            return Ok(files);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener archivos del contenedor {ContainerName}", containerName);
            return StatusCode(500, $"Error al obtener archivos del contenedor {containerName}");
        }
    }

    // POST /api/azureblob/upload
    // Sube un archivo a Azure Blob Storage
    [HttpPost("upload")]
    public async Task<ActionResult<string>> UploadFile(
        [FromForm] IFormFile file, 
        [FromForm] string containerName = "demo-container")
    {
        if (file == null || file.Length == 0)
        {
            return BadRequest("No se proporcionó ningún archivo");
        }

        try
        {
            var fileName = await _blobService.UploadFileAsync(file.OpenReadStream(), file.FileName, containerName);
            return Ok(new { message = "Archivo subido exitosamente", fileName });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al subir archivo");
            return StatusCode(500, "Error al subir el archivo a Azure Blob Storage");
        }
    }
}


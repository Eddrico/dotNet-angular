import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// ============================================
// SERVICIO: AzureBlobService
// DESCRIPCIÓN: Servicio para comunicarse con la API de Azure Blob Storage
// ============================================

@Injectable({
  providedIn: 'root'
})
export class AzureBlobService {
  private apiUrl = 'http://localhost:5000/api/azureblob';

  constructor(private http: HttpClient) { }

  // Obtiene la lista de contenedores
  getContainers(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/containers`);
  }

  // Obtiene la lista de archivos en un contenedor
  getFiles(containerName: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/files/${containerName}`);
  }

  // Sube un archivo a Azure Blob Storage
  uploadFile(file: File, containerName: string = 'demo-container'): Observable<any> {
    // FormData: Permite enviar archivos mediante HTTP
    const formData = new FormData();
    formData.append('file', file);
    formData.append('containerName', containerName);

    // POST /api/azureblob/upload
    return this.http.post(`${this.apiUrl}/upload`, formData);
  }
}


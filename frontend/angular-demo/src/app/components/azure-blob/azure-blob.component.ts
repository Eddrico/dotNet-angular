import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AzureBlobService } from '../../services/azure-blob.service';

// ============================================
// COMPONENTE: AzureBlobComponent
// DESCRIPCIÓN: Componente para interactuar con Azure Blob Storage
// ============================================

@Component({
  selector: 'app-azure-blob',
  standalone: true,
  imports: [CommonModule, FormsModule], // FormsModule necesario para ngModel
  templateUrl: './azure-blob.component.html',
  styleUrl: './azure-blob.component.css'
})
export class AzureBlobComponent implements OnInit {
  containers: string[] = [];
  files: string[] = [];
  selectedContainer: string = 'demo-container';
  loading = false;
  error: string | null = null;
  uploadSuccess = false;

  constructor(private azureBlobService: AzureBlobService) { }

  ngOnInit(): void {
    this.loadContainers();
  }

  // Carga la lista de contenedores
  loadContainers(): void {
    this.loading = true;
    this.error = null;

    this.azureBlobService.getContainers().subscribe({
      next: (data) => {
        this.containers = data;
        this.loading = false;
        
        // Si hay contenedores, cargar archivos del primero
        if (this.containers.length > 0 && !this.selectedContainer) {
          this.selectedContainer = this.containers[0];
          this.loadFiles();
        }
      },
      error: (err) => {
        console.error('Error al cargar contenedores:', err);
        this.error = 'Error al conectar con Azure Blob Storage. Verifica la configuración en appsettings.json';
        this.loading = false;
      }
    });
  }

  // Carga los archivos de un contenedor
  loadFiles(): void {
    if (!this.selectedContainer) return;

    this.loading = true;
    this.error = null;

    this.azureBlobService.getFiles(this.selectedContainer).subscribe({
      next: (data) => {
        this.files = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar archivos:', err);
        this.error = `Error al cargar archivos del contenedor ${this.selectedContainer}`;
        this.loading = false;
      }
    });
  }

  // Maneja la selección de un contenedor
  onContainerChange(): void {
    this.loadFiles();
  }

  // Maneja la subida de un archivo
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.loading = true;
    this.error = null;
    this.uploadSuccess = false;

    this.azureBlobService.uploadFile(file, this.selectedContainer).subscribe({
      next: (response) => {
        this.uploadSuccess = true;
        this.loading = false;
        // Recargar la lista de archivos
        this.loadFiles();
        // Limpiar el input
        input.value = '';
      },
      error: (err) => {
        console.error('Error al subir archivo:', err);
        this.error = 'Error al subir el archivo';
        this.loading = false;
      }
    });
  }
}


import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

// ============================================
// COMPONENTE: ChildThreeComponent
// DESCRIPCIÓN: Componente hijo que demuestra Two-Way Binding con el padre
// ============================================

@Component({
  selector: "app-child-three",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./child-three.component.html",
  styleUrl: "./child-three.component.css",
})
export class ChildThreeComponent {
  // ============================================
  // TWO-WAY BINDING: Convención de Angular
  // Para crear two-way binding, necesitas:
  // 1. @Input() con el nombre de la propiedad (ej: sharedValue)
  // 2. @Output() con el nombre de la propiedad + "Change" (ej: sharedValueChange)
  // ============================================

  // @Input: Recibe el valor del padre
  @Input() sharedValue: string = "";

  // @Output: Emite cambios al padre (el nombre debe ser: propiedad + "Change")
  @Output() sharedValueChange = new EventEmitter<string>();

  // Método para actualizar el valor desde el hijo
  updateValue(newValue: string): void {
    this.sharedValue = newValue;
    // Emitir el cambio al padre
    this.sharedValueChange.emit(newValue);
    console.log("Hijo actualizó el valor a:", newValue);
  }

  // Método para incrementar un contador compartido
  incrementSharedCounter(): void {
    const currentValue = parseInt(this.sharedValue) || 0;
    const newValue = (currentValue + 1).toString();
    this.updateValue(newValue);
  }

  // Método para resetear el valor
  resetValue(): void {
    this.updateValue("0");
  }
}


import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";

// ============================================
// COMPONENTE: ChildOneComponent
// DESCRIPCIÓN: Componente hijo que demuestra @Input() y @Output()
// ============================================

@Component({
  selector: "app-child-one",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./child-one.component.html",
  styleUrl: "./child-one.component.css",
})
export class ChildOneComponent {
  // ============================================
  // @Input(): Recibe datos del componente padre
  // ============================================
  @Input() messageFromParent: string = "";
  @Input() counterFromParent: number = 0;

  // Contador interno del hijo
  childCounter = 0;

  // ============================================
  // @Output(): Envía datos al componente padre
  // ============================================
  @Output() messageToParent = new EventEmitter<string>();
  @Output() counterToParent = new EventEmitter<number>();

  // Método para enviar mensaje al padre
  sendMessageToParent(): void {
    const message = `Mensaje del hijo: ${new Date().toLocaleTimeString()}`;
    this.messageToParent.emit(message);
    console.log("Hijo envió mensaje al padre:", message);
  }

  // Método para incrementar contador y enviarlo al padre
  incrementAndSend(): void {
    this.childCounter++;
    this.counterToParent.emit(this.childCounter);
    console.log("Hijo envió contador al padre:", this.childCounter);
  }

  // Método que puede ser llamado desde el padre usando ViewChild
  receiveMessageFromParent(message: string): void {
    console.log("Hijo recibió mensaje del padre (ViewChild):", message);
    alert(`Hijo recibió: ${message}`);
  }

  // Método para resetear el contador (llamado desde el padre)
  resetCounter(): void {
    this.childCounter = 0;
    this.counterToParent.emit(this.childCounter);
    console.log("Hijo reseteó contador");
  }
}

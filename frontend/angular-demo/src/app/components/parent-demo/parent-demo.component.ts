import { Component, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ChildOneComponent } from "../child-one/child-one.component";
import { ChildTwoComponent } from "../child-two/child-two.component";
import { ChildThreeComponent } from "../child-three/child-three.component";
import { SharedDataService } from "../../services/shared-data.service";

// ============================================
// COMPONENTE: ParentDemoComponent
// DESCRIPCIÓN: Componente padre que demuestra comunicación con componentes hijos
// ============================================

@Component({
  selector: "app-parent-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ChildOneComponent,
    ChildTwoComponent,
    ChildThreeComponent,
  ],
  templateUrl: "./parent-demo.component.html",
  styleUrl: "./parent-demo.component.css",
})
export class ParentDemoComponent implements OnInit {
  // Datos del padre que se pasan a los hijos
  parentMessage = "Hola desde el padre!";
  parentCounter = 0;

  // Datos recibidos de los hijos
  messageFromChild: string = "";
  counterFromChild: number = 0;

  // Variable para two-way binding con ngModel
  twoWayBindingValue: string = "Escribe algo aquí...";

  // Variable para two-way binding con componente hijo
  sharedValueWithChild: string = "Valor inicial compartido";

  // ViewChild para acceder directamente al componente hijo
  @ViewChild(ChildOneComponent) childOneComponent!: ChildOneComponent;

  constructor(public sharedDataService: SharedDataService) {}

  ngOnInit(): void {
    // Suscribirse a cambios del servicio compartido
    this.sharedDataService.sharedData$.subscribe((data) => {
      console.log("Padre recibió datos del servicio:", data);
    });
  }

  // ============================================
  // MÉTODO 1: Comunicación con @Output()
  // El hijo emite un evento y el padre lo escucha
  // ============================================
  onChildMessage(message: string): void {
    this.messageFromChild = message;
    console.log("Padre recibió mensaje del hijo:", message);
  }

  onChildCounterChange(counter: number): void {
    this.counterFromChild = counter;
    console.log("Padre recibió contador del hijo:", counter);
  }

  // ============================================
  // MÉTODO 2: Comunicación con ViewChild
  // El padre accede directamente al hijo
  // ============================================
  callChildMethod(): void {
    if (this.childOneComponent) {
      this.childOneComponent.receiveMessageFromParent(
        "Mensaje desde el padre usando ViewChild!"
      );
    }
  }

  resetChildCounter(): void {
    if (this.childOneComponent) {
      this.childOneComponent.resetCounter();
    }
  }

  // ============================================
  // MÉTODO 3: Comunicación con Servicio Compartido
  // ============================================
  updateSharedData(): void {
    this.sharedDataService.updateData({
      message: "Datos actualizados desde el padre",
      timestamp: new Date().toISOString(),
    });
  }

  // Métodos para cambiar datos que se pasan a los hijos
  updateParentMessage(): void {
    this.parentMessage = `Mensaje actualizado: ${new Date().toLocaleTimeString()}`;
  }

  incrementParentCounter(): void {
    this.parentCounter++;
  }
}

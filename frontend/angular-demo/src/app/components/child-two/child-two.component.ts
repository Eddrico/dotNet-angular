import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SharedDataService } from "../../services/shared-data.service";
import { Subscription } from "rxjs";

// ============================================
// COMPONENTE: ChildTwoComponent
// DESCRIPCIÓN: Componente hijo que demuestra comunicación con servicio compartido
// ============================================

@Component({
  selector: "app-child-two",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./child-two.component.html",
  styleUrl: "./child-two.component.css",
})
export class ChildTwoComponent implements OnInit, OnDestroy {
  // Datos recibidos del servicio compartido
  sharedData: any = null;
  private subscription?: Subscription;

  constructor(public sharedDataService: SharedDataService) {}

  ngOnInit(): void {
    // Suscribirse a los cambios del servicio compartido
    this.subscription = this.sharedDataService.sharedData$.subscribe((data) => {
      this.sharedData = data;
      console.log("ChildTwo recibió datos del servicio:", data);
    });
  }

  ngOnDestroy(): void {
    // Limpiar la suscripción cuando el componente se destruye
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  // Método para actualizar datos desde el hijo
  updateDataFromChild(): void {
    this.sharedDataService.updateData({
      message: "Datos actualizados desde ChildTwo",
      timestamp: new Date().toISOString(),
      source: "ChildTwo",
    });
  }
}


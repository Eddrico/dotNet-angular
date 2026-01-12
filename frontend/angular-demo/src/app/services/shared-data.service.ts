import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

// ============================================
// SERVICIO: SharedDataService
// DESCRIPCIÓN: Servicio para compartir datos entre componentes
// Usa BehaviorSubject para mantener el estado actual y permitir suscripciones
// ============================================

@Injectable({
  providedIn: "root", // Singleton: una sola instancia para toda la app
})
export class SharedDataService {
  // BehaviorSubject: Mantiene el último valor y permite suscripciones
  private sharedDataSubject = new BehaviorSubject<any>(null);

  // Observable público para que los componentes se suscriban
  public sharedData$: Observable<any> = this.sharedDataSubject.asObservable();

  // Método para actualizar los datos compartidos
  updateData(data: any): void {
    console.log("Servicio actualizado con:", data);
    this.sharedDataSubject.next(data);
  }

  // Método para obtener el valor actual (sin suscripción)
  getCurrentData(): any {
    return this.sharedDataSubject.value;
  }
}


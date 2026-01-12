import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  AfterViewInit,
  AfterViewChecked,
  AfterContentInit,
  AfterContentChecked,
  DoCheck,
  Input,
  SimpleChanges,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
} from "@angular/core";
import { CommonModule } from "@angular/common";

// ============================================
// COMPONENTE: LifecycleDemoComponent
// DESCRIPCIÓN: Demuestra los hooks del ciclo de vida de Angular
// Este componente muestra cuándo se ejecuta cada hook del ciclo de vida
// ============================================

@Component({
  selector: "app-lifecycle-demo",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./lifecycle-demo.component.html",
  styleUrl: "./lifecycle-demo.component.css",
})
export class LifecycleDemoComponent
  implements
    OnInit,
    OnDestroy,
    OnChanges,
    AfterViewInit,
    AfterViewChecked,
    AfterContentInit,
    AfterContentChecked,
    DoCheck
{
  // Array para almacenar los logs de los lifecycles
  lifecycleLogs: string[] = [];

  // Contador para demostrar cambios
  counter = 0;

  // Input para demostrar OnChanges
  @Input() message: string = "";

  // ViewChild para acceder a un elemento del DOM
  @ViewChild("demoElement") demoElement!: ElementRef;

  // Intervalo para demostrar OnDestroy
  private intervalId: any;

  constructor(private cdr: ChangeDetectorRef) {
    this.log("constructor", "El componente se está construyendo");
  }

  // ============================================
  // HOOK: ngOnChanges
  // Se ejecuta cuando cambian los @Input() properties
  // ============================================
  ngOnChanges(changes: SimpleChanges): void {
    this.log("ngOnChanges", `Input cambió: ${JSON.stringify(changes)}`);
  }

  // ============================================
  // HOOK: ngOnInit
  // Se ejecuta UNA VEZ después de que Angular inicializa el componente
  // Es el lugar ideal para cargar datos iniciales
  // ============================================
  ngOnInit(): void {
    this.log("ngOnInit", "Componente inicializado - Ideal para cargar datos");

    // Ejemplo: Iniciar un intervalo
    this.intervalId = setInterval(() => {
      this.counter++;
      this.log("Interval", `Contador: ${this.counter}`);
    }, 3000);
  }

  // ============================================
  // HOOK: ngDoCheck
  // Se ejecuta en CADA ciclo de detección de cambios
  // ⚠️ Cuidado: Se ejecuta MUY frecuentemente
  // ============================================
  ngDoCheck(): void {
    // Comentado para no llenar la consola
    // this.log('ngDoCheck', 'Detección de cambios ejecutada');
  }

  // ============================================
  // HOOK: ngAfterContentInit
  // Se ejecuta UNA VEZ después de que Angular proyecta contenido externo
  // ============================================
  ngAfterContentInit(): void {
    this.log("ngAfterContentInit", "Contenido proyectado inicializado");
  }

  // ============================================
  // HOOK: ngAfterContentChecked
  // Se ejecuta después de cada verificación del contenido proyectado
  // ============================================
  ngAfterContentChecked(): void {
    // Comentado para no llenar la consola
    // this.log('ngAfterContentChecked', 'Contenido verificado');
  }

  // ============================================
  // HOOK: ngAfterViewInit
  // Se ejecuta UNA VEZ después de que Angular inicializa las vistas del componente
  // Es el lugar ideal para acceder a elementos del DOM con @ViewChild
  // ============================================
  ngAfterViewInit(): void {
    this.log(
      "ngAfterViewInit",
      "Vista inicializada - Puedes acceder al DOM aquí"
    );

    // Ejemplo: Acceder a un elemento del DOM
    if (this.demoElement) {
      console.log("Elemento del DOM:", this.demoElement.nativeElement);
    }
  }

  // ============================================
  // HOOK: ngAfterViewChecked
  // Se ejecuta después de cada verificación de las vistas del componente
  // ============================================
  ngAfterViewChecked(): void {
    // Comentado para no llenar la consola
    // this.log('ngAfterViewChecked', 'Vista verificada');
  }

  // ============================================
  // HOOK: ngOnDestroy
  // Se ejecuta ANTES de que Angular destruya el componente
  // Es el lugar ideal para limpiar recursos (suscripciones, intervalos, etc.)
  // ============================================
  ngOnDestroy(): void {
    this.log("ngOnDestroy", "Componente siendo destruido - Limpiando recursos");

    // Ejemplo: Limpiar intervalo
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.log("ngOnDestroy", "Intervalo limpiado");
    }
  }

  // ============================================
  // MÉTODOS AUXILIARES
  // ============================================

  // Agrega un log al array con timestamp
  private log(hook: string, message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${hook}: ${message}`;
    this.lifecycleLogs.unshift(logEntry); // Agregar al inicio

    // Limitar a 20 logs para no llenar la pantalla
    if (this.lifecycleLogs.length > 20) {
      this.lifecycleLogs.pop();
    }

    // También loguear en consola
    console.log(logEntry);
  }

  // Método para incrementar el contador manualmente
  incrementCounter(): void {
    this.counter++;
    this.log("User Action", `Contador incrementado a ${this.counter}`);
  }

  // Método para limpiar los logs
  clearLogs(): void {
    this.lifecycleLogs = [];
    this.log("User Action", "Logs limpiados");
  }
}

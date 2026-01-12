import { Pipe, PipeTransform } from "@angular/core";

// ============================================
// PIPE: CurrencyFormatPipe
// DESCRIPCIÓN: Formatea números como moneda con símbolo de dólar
// Uso: {{ price | currencyFormat }}
// ============================================

@Pipe({
  name: "currencyFormat",
  standalone: true, // Standalone: puede usarse sin módulo
})
export class CurrencyFormatPipe implements PipeTransform {
  // Transform: Método que Angular llama para transformar el valor
  transform(value: number | null | undefined): string {
    // Si el valor es null o undefined, retornar string vacío
    if (value == null || value == undefined) {
      return "";
    }

    // Formatear el número con 2 decimales
    // '1.2-2': mínimo 1 dígito entero, exactamente 2 decimales
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

    // Retornar con símbolo de dólar
    return `$${formatted}`;
  }
}

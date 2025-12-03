// src/calculadora.js
export class Calculadora {
  static sumar(a, b) {
    return a + b;
  }

  static restar(a, b) {
    return a - b; // ¡Ahora sí está bien!
  }

  static multiplicar(a, b) {
    return a * b;
  }

  static dividir(a, b) {
    if (b === 0) {
      throw new Error("División por cero");
    }
    return a / b;
  }

  static esPar(numero) {
    return numero % 2 === 0;
  }

  static potencia(base, exponente) {
    return base ** exponente;
  }
}

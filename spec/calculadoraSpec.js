// spec/calculadoraSpec.js
import { Calculadora } from '../src/calculadora.js';

describe('Calculadora (con Karma)', function () {

  it('debe sumar correctamente', function () {
    expect(Calculadora.sumar(10, 5)).toBe(15);
    expect(Calculadora.sumar(-8, 3)).toBe(-5);
  });

  it('debe restar correctamente', function () {
    expect(Calculadora.restar(10, 5)).toBe(5);
    expect(Calculadora.restar(5, 10)).toBe(-5);
  });

  it('debe manejar división por cero', function () {
    expect(() => Calculadora.dividir(10, 0)).toThrow();
    expect(() => Calculadora.dividir(10, 0)).toThrowError("División por cero");
    expect(() => Calculadora.dividir(10, 2)).not.toThrow();
  });

  it('debe identificar números pares e impares', function () {
    expect(Calculadora.esPar(4)).toBeTrue();
    expect(Calculadora.esPar(0)).toBeTrue();
    expect(Calculadora.esPar(-3)).toBeFalse();
    expect(Calculadora.esPar(7)).toBeFalse();
  });

  // Pruebas con spies
  it('puedo espiar el método multiplicar', function () {
    spyOn(Calculadora, 'multiplicar').and.returnValue(999);
    
    const resultado = Calculadora.multiplicar(5, 8);
    
    expect(Calculadora.multiplicar).toHaveBeenCalled();
    expect(Calculadora.multiplicar).toHaveBeenCalledWith(5, 8);
    expect(resultado).toBe(999);
  });

  beforeEach(function () {
      console.log("Iniciando test de potencia...");
  });

  afterEach(function () {
      console.log("Fin del test de potencia...");
  });
 
  it("debe calcular potencias con exponente positivo", function () {
      expect(Calculadora.potencia(2,3)).toBe(8);
      expect(Calculadora.potencia(5,2)).toBe(25);
  });
  
  it("debe retornar 1 cuando el exponente es 0", function () {
    expect(Calculadora.potencia(10, 0)).toBe(1);
    expect(Calculadora.potencia(-3, 0)).toBe(1);
  });

  it("debe manejar exponentes negativos", function () {
    expect(Calculadora.potencia(2, -1)).toBe(1/2);
    expect(Calculadora.potencia(2, -3)).toBe(1/8);
  });


  it("debe calcular correctamente cuando la base es negativa y exponente par", function () {
    expect(Calculadora.potencia(-2, 4)).toBe(16);
  });


  it("debe calcular correctamente cuando la base es negativa y exponente impar", function () {
    expect(Calculadora.potencia(-2, 3)).toBe(-8);
  });


  it("debe ejecutar un test asíncrono usando done", function (done) {
    setTimeout(() => {
      expect(Calculadora.sumar(1, 2)).toBe(3);
      done();
    }, 100);
  });

  it("debe ejecutar un test asíncrono usando async/await", async function () {
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
    await delay(50);
    expect(Calculadora.restar(10, 4)).toBe(6);
  });
});

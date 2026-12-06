/* =====================================================================
   Prueba práctica UD4 · Versión B · Ejercicio 2 · Escribe funciones
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

// Escribe aquí las cuatro funciones: crearNumerador, contarDigitos,
// compradoresUnicos y totalPagado. Todas documentadas con JSDoc.
// Datos: entradas.js (ya está cargado).

/**
 * Importe de una compra (cantidad × precio). Puedes usarla.
 * @param {Entrada} entrada
 * @returns {number}
 */
const importeDe = (entrada) => entrada.cantidad * entrada.precio;

/**
 * Crea un generador de identificadores con prefijo: 'ENT-001', 'ENT-002'…
 * Cada generador lleva su propia cuenta (closure).
 * @param {string} prefijo
 * @returns {() => string}
 */
function crearNumerador(prefijo) {
  let ultimo = 0;
  return () => {
    ultimo += 1;
    return `${prefijo}-${String(ultimo).padStart(3, '0')}`;
  };
}
const numero = crearNumerador('ENT');
const otroNumerador = crearNumerador('ENT');
console.assert(numero() === 'ENT-001', 'primer id');
console.assert(numero() === 'ENT-002', 'segundo id');
console.assert(otroNumerador() === 'ENT-001', 'numeradores independientes');

/**
 * Cuenta los dígitos de un entero no negativo (recursiva).
 * Caso base: n < 10 (un solo dígito: hay 1).
 * @param {number} n
 * @returns {number}
 */
function contarDigitos(n) {
  if (n < 10) {
    return 1;
  }
  return 1 + contarDigitos(Math.trunc(n / 10));
}
console.assert(contarDigitos(2026) === 4, 'contarDigitos(2026)');
console.assert(contarDigitos(7) === 1, 'contarDigitos de un dígito');

/**
 * Nombres de comprador sin repetir, en orden alfabético español.
 * @param {Entrada[]} lista
 * @returns {string[]}
 */
function compradoresUnicos(lista) {
  return [...new Set(lista.map((e) => e.comprador))].toSorted((a, b) => a.localeCompare(b, 'es'));
}
console.assert(JSON.stringify(compradoresUnicos(entradas)) === JSON.stringify(['Ángela', 'Carmen', 'Jonay']), 'compradoresUnicos');

/**
 * Suma de los importes de las compras pagadas.
 * @param {Entrada[]} lista
 * @returns {number}
 */
function totalPagado(lista) {
  return lista.filter((e) => e.pagada).reduce((suma, e) => suma + importeDe(e), 0);
}
console.assert(totalPagado(entradas) === 105, 'totalPagado');
console.assert(totalPagado([]) === 0, 'totalPagado de lista vacía');

console.log('Ejercicio 2: comprobaciones terminadas');

/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 2 · Escribe funciones
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

// Escribe aquí las cuatro funciones: crearGeneradorId, sumaDigitos,
// clientesUnicos y totalPagado. Todas documentadas con JSDoc.
// Datos: alquileres.js (ya está cargado).

/**
 * Importe de un alquiler (horas × precio por hora). Puedes usarla.
 * @param {Alquiler} alquiler
 * @returns {number}
 */
const importeDe = (alquiler) => alquiler.horas * alquiler.precioHora;

/**
 * Crea un generador de identificadores con prefijo: 'BICI-001', 'BICI-002'…
 * Cada generador lleva su propia cuenta (closure).
 * @param {string} prefijo
 * @returns {() => string}
 */
function crearGeneradorId(prefijo) {
  let ultimo = 0;
  return () => {
    ultimo += 1;
    return `${prefijo}-${String(ultimo).padStart(3, '0')}`;
  };
}
const idBici = crearGeneradorId('BICI');
const otroGenerador = crearGeneradorId('BICI');
console.assert(idBici() === 'BICI-001', 'primer id');
console.assert(idBici() === 'BICI-002', 'segundo id');
console.assert(otroGenerador() === 'BICI-001', 'generadores independientes');

/**
 * Suma los dígitos de un entero no negativo (recursiva).
 * Caso base: n < 10 (un solo dígito: la suma es el propio n).
 * @param {number} n
 * @returns {number}
 */
function sumaDigitos(n) {
  if (n < 10) {
    return n;
  }
  return (n % 10) + sumaDigitos(Math.trunc(n / 10));
}
console.assert(sumaDigitos(1234) === 10, 'sumaDigitos(1234)');
console.assert(sumaDigitos(7) === 7, 'sumaDigitos de un dígito');

/**
 * Nombres de cliente sin repetir, en orden alfabético español.
 * @param {Alquiler[]} lista
 * @returns {string[]}
 */
function clientesUnicos(lista) {
  return [...new Set(lista.map((a) => a.cliente))].toSorted((a, b) => a.localeCompare(b, 'es'));
}
console.assert(JSON.stringify(clientesUnicos(alquileres)) === JSON.stringify(['Álvaro', 'Bruno', 'Nayra']), 'clientesUnicos');

/**
 * Suma de los importes de los alquileres pagados.
 * @param {Alquiler[]} lista
 * @returns {number}
 */
function totalPagado(lista) {
  return lista.filter((a) => a.pagado).reduce((suma, a) => suma + importeDe(a), 0);
}
console.assert(totalPagado(alquileres) === 79, 'totalPagado');
console.assert(totalPagado([]) === 0, 'totalPagado de lista vacía');

console.log('Ejercicio 2: comprobaciones terminadas');

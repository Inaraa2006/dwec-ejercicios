/* =====================================================================
   Prueba práctica UD4 · Versión B · Ejercicio 2 · Escribe funciones
   Nombre y apellidos:
   ===================================================================== */
'use strict';

// Cuatro apartados (a–d). En cada uno: la función con su JSDoc y, debajo,
// al menos un console.assert con el valor esperado.
// Datos: entradas.js (ya está cargado).

/**
 * Importe de una compra (cantidad × precio). Puedes usarla.
 * @param {Entrada} entrada
 * @returns {number}
 */
const importeDe = (entrada) => entrada.cantidad * entrada.precio;


// ----- a) crearNumerador · función con JSDoc + su console.assert ---------------
/**
 * Crea un generador de identificadores incrementales con prefijo y 3 cifras.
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

const num1 = crearNumerador('ENT');
const num2 = crearNumerador('ENT');
console.assert(num1() === 'ENT-001', 'primer identificador');
console.assert(num1() === 'ENT-002', 'segundo identificador');
console.assert(num2() === 'ENT-001', 'segundo numerador independiente');



// ----- b) contarDigitos · función con JSDoc + su console.assert ---------------
/**
 * Cuenta los dígitos de un entero no negativo de forma recursiva.
 * Caso base: n < 10 (tiene un solo dígito).
 * @param {number} n
 * @returns {number}
 */
function contarDigitos(n) {
  // Caso base: si n es menor que 10, solo tiene 1 dígito
  if (n < 10) {
    return 1;
  }
  return 1 + contarDigitos(Math.trunc(n / 10));
}

console.assert(contarDigitos(2026) === 4, 'contarDigitos(2026)');
console.assert(contarDigitos(7) === 1, 'contarDigitos(7)');



// ----- c) compradoresUnicos · función con JSDoc + su console.assert ---------------
/**
 * Devuelve los nombres de comprador sin repetir, ordenados en español.
 * @param {Array<{ comprador: string }>} lista
 * @returns {string[]}
 */
function compradoresUnicos(lista) {
  return [...new Set(lista.map((e) => e.comprador))].toSorted((a, b) =>
    a.localeCompare(b, 'es')
  );
}

console.assert(
  JSON.stringify(compradoresUnicos(entradas)) ===
    JSON.stringify(['Ángela', 'Carmen', 'Jonay']),
  'compradoresUnicos'
);



// ----- d) totalPagado · función con JSDoc + su console.assert ---------------
/**
 * Suma los importes de las compras pagadas.
 * @param {Array<{ cantidad: number, precio: number, pagada: boolean }>} lista
 * @returns {number}
 */
function totalPagado(lista) {
  return lista
    .filter((e) => e.pagada)
    .reduce((suma, e) => suma + importeDe(e), 0);
}

console.assert(totalPagado(entradas) === 105, 'totalPagado con entradas');
console.assert(totalPagado([]) === 0, 'totalPagado con lista vacía');

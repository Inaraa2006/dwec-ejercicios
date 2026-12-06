/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 2 · Escribe funciones
   Nombre y apellidos: Inara Mendoza Acosta
   ===================================================================== */
'use strict';

// Cuatro apartados (a–d). En cada uno: la función con su JSDoc y, debajo,
// al menos un console.assert con el valor esperado.
// Datos: alquileres.js (ya está cargado).

/**
 * Importe de un alquiler (horas × precio por hora). Puedes usarla.
 * @param {Alquiler} alquiler
 * @returns {number}
 */
const importeDe = (alquiler) => alquiler.horas * alquiler.precioHora;


// ----- a) crearGeneradorId · función con JSDoc + su console.assert ---------------
/*crearGeneradorId(prefijo) (closure): devuelve una función que, cada vez que se llama, genera el siguiente 
identificador: 'BICI-001', 'BICI-002'… (número con tres cifras: padStart). Dos generadores creados por 
separado llevan cuentas independientes. Assert: los dos primeros identificadores y que un segundo 
generador empieza otra vez en 'BICI-001'*/
/**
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


// ----- b) sumaDigitos · función con JSDoc + su console.assert ---------------
/*sumaDigitos(n) (recursiva, sin bucles ni pasar a texto): suma los dígitos de un entero no negativo con % 10 
y Math.trunc(n / 10). Indica en un comentario cuál es el caso base. sumaDigitos(1234) → 10 · sumaDigitos(7) 
→ 7. Assert: los dos valores anteriores.*/
/**
 * 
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

// ----- c) clientesUnicos · función con JSDoc + su console.assert ---------------
/*clientesUnicos(lista): array con los nombres de cliente sin repetir (Set), en orden alfabético con 
localeCompare. Con alquileres → ['Álvaro', 'Bruno', 'Nayra'] (fíjate en la tilde: sin localeCompare, Álvaro 
sale el último). Assert: compara los arrays con JSON.stringify*/

function clientesUnicos(lista){
   return [...new Set(lista.map((a) => a.cliente))].toSorted((a, b) => a.localeCompare(b, 'es'));
}
console.assert(JSON.stringify(clientesUnicos(alquileres)) === JSON.stringify(['Álvaro', 'Bruno', 'Nayra']), 'clientesUnicos');

// ----- d) totalPagado · función con JSDoc + su console.assert ---------------
/*totalPagado(lista): suma de los importes de los alquileres pagados, con filter y reduce (y importeDe). Con 
alquileres → 79; con una lista vacía → 0. Assert: los dos valores anteriores.*/

/**
 * 
 * @param {Alquiler[]} lista
 * @returns {number} 
 */
function totalPagado(lista) {
   return lista.filter((a) => a.pagado).reduce((suma, a) => suma + importeDe(a), 0);
}

console.assert(totalPagado(alquileres) === 79, 'totalPagado');
console.assert(totalPagado([]) === 0, 'totalPagado de lista vacía');

/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 2 · Escribe funciones
   Nombre y apellidos:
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
/**
 * @param
 */
function crearNumerador(prefijo) {

}

/*crearNumerador(prefijo) (closure): devuelve una función que, cada vez que se llama, genera el siguiente
identificador: 'ENT-001', 'ENT-002'… (número con tres cifras: padStart). Dos numeradores creados por
separado llevan cuentas independientes. Assert: los dos primeros identificadores y que un segundo
numerador empieza otra vez en 'ENT-001'*/


// ----- b) sumaDigitos · función con JSDoc + su console.assert ---------------



// ----- c) clientesUnicos · función con JSDoc + su console.assert ---------------

function clientesUnicos(alquileres){
   const todos = alquileres.flatMap((a) => a.cliente ?? []);
   return [...new Set(todos)].toSorted((a, b) => a.localeCompare(b, 'es'));
}

/*compradoresUnicos(lista): array con los nombres de comprador sin repetir (Set), en orden alfabético con
localeCompare. Con entradas → ['Ángela', 'Carmen', 'Jonay'] (fíjate en la tilde: sin localeCompare, Ángela
sale la última). Assert: compara los arrays con JSON.stringif*/

// ----- d) totalPagado · función con JSDoc + su console.assert ---------------

function totalPagado(alquileres, lista) {
   return importeDe
}

/* totalPagado(lista): suma de los importes de las compras pagadas, con filter y reduce (y importeDe). Con
entradas → 105; con una lista vacía → 0. Assert: los dos valores anteriores*/
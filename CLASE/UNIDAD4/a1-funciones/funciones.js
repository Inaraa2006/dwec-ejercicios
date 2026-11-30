'use strict';

//punto 2
const celsiusAFahrenheit = (celsius) => celsius * 1.8 + 32;

/**
 * 
 * @param {number} anio 
 * @returns {boolean}
 */
function esBisiesto(anio) {
    return ( anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

console.assert(esBisiesto(2024) === true, '2024 debería ser bisiesto');
console.assert(esBisiesto(1900) === false, '1900 no debería ser bisiesto');
console.assert(esBisiesto(2000) === true, '2000 debería ser bisiesto');


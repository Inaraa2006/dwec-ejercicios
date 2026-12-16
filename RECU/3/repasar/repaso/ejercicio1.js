// Recuperación UD3 · Ejercicio 1 · Predice la salida
// Nombre y apellidos:
'use strict';

// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes comprobarlo
// abriendo ejercicio1.html con Live Server y la consola (F12).

// P1
console.log('Lanzarote'.slice(-4).toUpperCase(), 'a-b-c'.split('-').length);
// Muestra: ROTE 3
// Porque: slice(-4) toma los últimos 4 caracteres ('rote') en mayúsculas ('ROTE') y split('-') divide en un array de 3 elementos.

// P2
console.log(parseInt('7.8€'), Number(''), Number('7,8'));
// Muestra: 7 0 NaN
// Porque: parseInt lee el entero hasta '€' (7), Number('') convierte cadena vacía a 0 y Number('7,8') no admite coma decimal (NaN).

// P3
console.log(Math.round(-2.5), Math.trunc(-2.7), (1.005).toFixed(2));
// Muestra: -2 -2 1.00
// Porque: Math.round(-2.5) redondea hacia +∞ (-2), Math.trunc corta decimales (-2) y (1.005).toFixed(2) muestra '1.00' por representación binaria en coma flotante.

// P4
const fecha = new Date(2026, 11, 32);
console.log(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
// Muestra: 2027 0 1
// Porque: el día 32 de diciembre (mes 11 en base 0) desborda Date y pasa al 1 de enero de 2027 (mes 0, día 1).

// P5 (tres líneas de salida, en orden)
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
// Muestra: A / C / B (en tres líneas)
// Porque: el bucle de eventos ejecuta primero el código síncrono ('A' y 'C') y después el callback del setTimeout cuando se vacía la pila.

// P6
localStorage.setItem('puntos', 5);
console.log(typeof localStorage.getItem('puntos'), localStorage.getItem('puntos') + 1);
// Muestra: string 51
// Porque: localStorage almacena siempre cadenas de texto ('5'), por lo que + 1 concatena ('51') en vez de sumar.


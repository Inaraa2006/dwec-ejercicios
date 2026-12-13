/* =====================================================================
   Prueba UD2 · Versión A · Ejercicio 4 · Amplía el código
   Mini consola con menú
   ---------------------------------------------------------------------
   Nombre y apellidos: Inara Mendoza Acosta

   El programa ya funciona con las opciones 1 y 2. Tu tarea:
     a) Escribe la función sumarDigitos(numero) con JSDoc.
     b) Escribe la función opcionDigitos() (opción 3 del menú).
     c) Conecta la opción 3 al menú (texto del menú y case del switch).
   No modifiques pedirNumero ni las opciones 1 y 2.
   ===================================================================== */
'use strict';
if (typeof prompt === 'undefined') { require('./_node-prompt.js'); } // solo actúa en Node

// =====================================================================
// 1. FUNCIÓN DE APOYO (no modificar)
// =====================================================================

/**
 * Pide un número al usuario hasta que sea válido (numérico y en rango).
 * @param {string} mensaje - Texto del cuadro de diálogo.
 * @param {number} [min=-Infinity] - Valor mínimo admitido.
 * @param {number} [max=Infinity] - Valor máximo admitido.
 * @returns {number|null} El número válido, o null si el usuario cancela.
 */
function pedirNumero(mensaje, min = -Infinity, max = Infinity) {
  let texto;
  let numero;
  do {
    texto = prompt(mensaje);
    if (texto === null) {
      return null; // Cancelar: se avisa a quien llama
    }
    numero = Number(texto);
  } while (texto.trim() === '' || Number.isNaN(numero) || numero < min || numero > max);
  return numero;
}

// =====================================================================
// 2. OPCIONES DEL MENÚ
// =====================================================================

/**
 * Opción 1. Muestra la tabla de multiplicar de un número del 1 al 10.
 * @returns {void}
 */
function opcionTabla() {
  const numero = pedirNumero('Número para la tabla (1-10):', 1, 10);
  if (numero === null) {
    console.log('Operación cancelada.');
    return;
  }
  let tabla = '';
  for (let i = 1; i <= 10; i += 1) {
    tabla += `${numero} × ${i} = ${numero * i}\n`;
  }
  console.log(tabla);
}

/**
 * Opción 2. Suma y media de los números del 1 al N.
 * @returns {void}
 */
function opcionSuma() {
  const limite = pedirNumero('Valor de N (1-1000):', 1, 1000);
  if (limite === null) {
    console.log('Operación cancelada.');
    return;
  }
  let suma = 0;
  for (let i = 1; i <= limite; i += 1) {
    suma += i;
  }
  const media = (suma / limite).toFixed(2);
  console.log(`Suma de 1 a ${limite}: ${suma} · Media: ${media}`);
}

// ----- a) ESCRIBE AQUÍ sumarDigitos(numero) -------------------------------
/**
 * Suma los dígitos de un entero positivo sin convertirlo a texto.
 *
 * @param {number} numero - Entero positivo.
 * @returns {number} Suma de sus dígitos.
 */
function sumarDigitos(numero) {
  let actual = Math.trunc(numero);
  let suma = 0;

  while (actual > 0) {
    suma += actual % 10;
    actual = Math.trunc(actual / 10);
  }

  return suma;
}


// ----- b) ESCRIBE AQUÍ opcionDigitos() ------------------------------------
/**
 * Opción 3. Muestra cuántos dígitos tiene un entero positivo, su suma y si es par o impar.
 * @returns {void}
 */
function opcionDigitos() {
  const numero = pedirNumero('Introduce un entero positivo:', 1, Infinity);
  if (numero === null) {
    console.log('Operación cancelada.');
    return;
  }

  const entero = Math.trunc(numero);
  const cantidadDigitos = String(entero).length;
  const suma = sumarDigitos(entero);
  const paridad = suma % 2 === 0 ? 'par' : 'impar';

  console.log(`${entero}: ${cantidadDigitos} dígito(s); suman ${suma} (${paridad}).`);
}


// =====================================================================
// 3. MENÚ PRINCIPAL
// =====================================================================

const MENU = `MINI CONSOLA · Prueba UD2
1. Tabla de multiplicar
2. Suma y media de 1 a N
0. Salir
Elige una opción:`;

let opcion;
do {
  opcion = pedirNumero(MENU, 0, 9);
  switch (opcion) {
    case 1:
      opcionTabla();
      break;
    case 2:
      opcionSuma();
      break;
    case 0:
    case null:
      console.log('Hasta luego.');
      break;
    default:
      console.log('Opción no disponible.');
  }
} while (opcion !== 0 && opcion !== null);

/*ejercicio4.js es una mini consola con menú (do…while + switch) que ya tiene dos opciones funcionando y una función 
de apoyo pedirNumero(mensaje, min, max), que devuelve un número válido o null si el usuario cancela. No modifiques 
pedirNumero ni las opciones 1 y 2. Añade la opción 3, «Análisis de dígitos»: 
a) 
b) 
c) 
Escribe la función sumarDigitos(numero), que recibe un entero positivo y devuelve la suma de sus dígitos, con 
un bucle while que use % 10 para obtener el último dígito y Math.trunc(numero / 10) para descartarlo (patrón 
acumulador). No conviertas el número a texto en esta función. Documéntala. Ejemplo: sumarDigitos(2024) 
→ 8. 
Escribe la función opcionDigitos(): pide un entero positivo con pedirNumero (si devuelve null, muestra 
«Operación cancelada.» y vuelve al menú), y muestra en una sola línea cuántos dígitos tiene, cuánto suman 
(usando sumarDigitos) y si la suma es par o impar (con un ternario). Ejemplo: 2024: 4 dígito(s); suman 8 (par). 
Conecta la opción al menú: añade la línea 3. Análisis de dígitos al texto del menú y el case 3 correspondiente 
en el switch, sin romper el funcionamiento de las demás opciones ni de «0. Salir». 
Comprobación: 2024 → 4 dígitos, suma 8, par · 7 → 1 dígito, suma 7, impar · 999 → 3 dígitos, suma 27, impar · Cancelar 
→ «Operación cancelada.» y vuelve el menú.*/
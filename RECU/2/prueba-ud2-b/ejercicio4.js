/* =====================================================================
   Prueba UD2 · Versión B · Ejercicio 4 · Amplía el código
   Mini consola con menú
   ---------------------------------------------------------------------
   Nombre y apellidos: Inara Mendoza Acosta

   El programa ya funciona con las opciones 1 y 2. Tu tarea:
     a) Escribe la función contarPasosCollatz(numero) con JSDoc.
     b) Escribe la función opcionCollatz() (opción 3 del menú).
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

// ----- a) ESCRIBE AQUÍ contarPasosCollatz(numero) -------------------------
/**
 * Cuenta cuántos pasos tarda un entero positivo en llegar a 1 según Collatz.
 *
 * @param {number} numero - Entero positivo inicial.
 * @returns {number} Número de pasos hasta llegar a 1.
 */
function contarPasosCollatz(numero) {
  let actual = Math.trunc(numero);
  let pasos = 0;

  while (actual > 1) {
    if (actual % 2 === 0) {
      actual = actual / 2;
    } else {
      actual = actual * 3 + 1;
    }
    pasos += 1;
  }

  return pasos;
}


// ----- b) ESCRIBE AQUÍ opcionCollatz() ------------------------------------
/**
 * Opción 3. Pide un entero positivo, calcula los pasos de Collatz y clasifica la secuencia.
 * @returns {void}
 */
function opcionCollatz() {
  const numero = pedirNumero('Introduce un entero positivo:', 1, Infinity);
  if (numero === null) {
    console.log('Operación cancelada.');
    return;
  }

  const entero = Math.trunc(numero);
  const pasos = contarPasosCollatz(entero);

  let tipoSecuencia;
  if (pasos < 10) {
    tipoSecuencia = 'secuencia corta';
  } else if (pasos < 50) {
    tipoSecuencia = 'secuencia media';
  } else {
    tipoSecuencia = 'secuencia larga';
  }

  console.log(`${entero} llega a 1 en ${pasos} pasos (${tipoSecuencia}).`);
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
pedirNumero ni las opciones 1 y 2. Añade la opción 3, «Secuencia de Collatz»: 
a) 
b) 
c) 
Escribe la función contarPasosCollatz(numero), que recibe un entero positivo y devuelve cuántos pasos hacen 
falta para llegar a 1 aplicando esta regla en un bucle while: si el número es par se divide entre 2; si es impar 
se multiplica por 3 y se suma 1 (patrón contador). Documéntala. Ejemplo: contarPasosCollatz(6) → 8 (6 → 3 
→ 10 → 5 → 16 → 8 → 4 → 2 → 1). Si el número ya es 1, devuelve 0. 
Escribe la función opcionCollatz(): pide un entero positivo con pedirNumero (si devuelve null, muestra 
«Operación cancelada.» y vuelve al menú), calcula los pasos con contarPasosCollatz y muestra en una sola 
línea cuántos pasos son y de qué tipo es la secuencia (if…else if): corta (menos de 10 pasos), media (de 10 a 
49) o larga (50 o más). Ejemplo: 6 llega a 1 en 8 pasos (secuencia corta). 
Conecta la opción al menú: añade la línea 3. Secuencia de Collatz al texto del menú y el case 3 correspondiente 
en el switch, sin romper el funcionamiento de las demás opciones ni de «0. Salir». 
Comprobación: 1 → 0 pasos, corta · 6 → 8 pasos, corta · 7 → 16 pasos, media · 27 → 111 pasos, larga · Cancelar → 
«Operación cancelada.» y vuelve el menú.*/
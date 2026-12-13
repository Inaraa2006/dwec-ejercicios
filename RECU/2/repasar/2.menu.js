// Enunciado f.1): entero positivo al revés con while (% 10, Math.trunc(n / 10)
// y invertido = invertido * 10 + cifra), sin pasar a texto y con JSDoc.
/**
 * Invierte las cifras de un entero positivo sin convertirlo a texto.
 *
 * @param {number} numero - Entero positivo.
 * @returns {number} Número con las cifras invertidas.
 */
function invertirNumero(numero) {
  let actual = Math.trunc(numero);
  let invertido = 0;

  while (actual > 0) {
    const cifra = actual % 10;
    invertido = invertido * 10 + cifra;
    actual = Math.trunc(actual / 10);
  }

  return invertido;
}

// Enunciado f.2): pide entero positivo con pedirNumero (si null -> 'Operación cancelada.' y vuelve);
// muestra en una línea el invertido y si es capicúa o no con ternario.
/**
 * Opción 3. Pide un entero positivo, muestra su inverso y si es capicúa.
 * @returns {void}
 */
function opcionCapicua() {
  const numero = pedirNumero('Introduce un entero positivo:', 1, Infinity);
  if (numero === null) {
    console.log('Operación cancelada.');
    return;
  }

  const entero = Math.trunc(numero);
  const invertido = invertirNumero(entero);
  const estado = entero === invertido ? 'capicúa' : 'no capicúa';

  console.log(`${entero}: invertido ${invertido} (${estado}).`);
}

// =====================================================================
// 3. MENÚ PRINCIPAL
// =====================================================================

// Enunciado f.3): añadir '3. Número capicúa' al menú y case 3 en el switch.
const MENU = `MINI CONSOLA · Prueba UD2
1. Tabla de multiplicar
2. Suma y media de 1 a N
3. Número capicúa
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
    case 3:
      opcionCapicua();
      break;
    case 0:
    case null:
      console.log('Hasta luego.');
      break;
    default:
      console.log('Opción no disponible.');
  }
} while (opcion !== 0 && opcion !== null);

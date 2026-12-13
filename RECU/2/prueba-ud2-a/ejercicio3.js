/* =====================================================================
   Prueba UD2 · Versión A · Ejercicio 3 · Escribe una función
   Coste de envío de un paquete
   ---------------------------------------------------------------------
   Nombre y apellidos: Inara Mendoza Acosta
   Escribe aquí la función costeEnvio(pesoKg, zona) y el programa que
   la usa, según el enunciado. Documenta la función con JSDoc.
   ===================================================================== */
'use strict';
if (typeof prompt === 'undefined') { require('./_node-prompt.js'); } // solo actúa en Node

// ----- FUNCIÓN -----------------------------------------------------------
/**
 * @param {number} pesoKg
 * @param {string} zona
 * @returns {number|null}
 */

function costeEnvio(pesoKg , zona) {
  if (typeof pesoKg !== 'number' || Number.isNaN(pesoKg) || pesoKg <= 0 || pesoKg > 30) {
    return null;
  }

    if (typeof zona !== 'string') {
    return null;
  }

  const zonaNormalizada = zona.trim().toLowerCase();

  let tarifaBase;
  if (pesoKg <= 1) {
    tarifaBase = 3.5;
  } else if (pesoKg <= 5) {
    tarifaBase = 6.0;
  } else {
    tarifaBase = 6.0 + (pesoKg - 5) * 0.8;
  }

    let multiplicador;
  switch (zonaNormalizada) {
    case 'canarias':
      multiplicador = 1;
      break;
    case 'peninsula':
      multiplicador = 1.5;
      break;
    case 'europa':
      multiplicador = 2.5;
      break;
    default:
      return null;
  }

  return tarifaBase * multiplicador;
}
   

// ----- PROGRAMA ----------------------------------------------------------
const pesoTexto = prompt('Peso del paquete (kg):');
const zonaTexto = prompt('Zona de envío:');

const pesoNumero = pesoTexto === null || pesoTexto.trim() === '' ? Number.NaN : Number(pesoTexto);
const coste = pesoTexto === null || zonaTexto === null ? null : costeEnvio(pesoNumero, zonaTexto);

console.log(coste === null ? 'Datos no válidos' : `Coste del envío: ${coste.toFixed(2)} €`);


/* ---------------------------------------------------------------------
   CASOS DE PRUEBA (rellena la columna «obtenido» tras ejecutar)
   pesoKg | zona        | esperado | obtenido
   -------|-------------|----------|---------
   0.5    | canarias    | 3.50     |
   5      | peninsula   | 9.00     |
   8      | ' Europa '  | 21.00    |
   31     | canarias    | null     |
   abc    | canarias    | null     |
   --------------------------------------------------------------------- */

   /*• Validación (cláusula de guarda): pesoKg debe ser un número mayor que 0 y menor o igual que 30; zona debe 
ser 'canarias', 'peninsula' o 'europa', en cualquier combinación de mayúsculas y con espacios alrededor 
(normalízala con trim() y toLowerCase()). Si algo no es válido, la función devuelve null y no muestra nada por 
consola. 
• Tarifa base por peso (if…else if): hasta 1 kg → 3,50 €; hasta 5 kg → 6,00 €; más de 5 kg → 6,00 € más 0,80 € 
por cada kilo por encima de 5 (admite decimales: 7,5 kg son 2,5 kg adicionales). 
• Multiplicador por zona (switch): canarias × 1 · peninsula × 1,5 · europa × 2,5. 
• Devuelve el coste como número (sin redondear). Documenta la función. 
Programa: pide el peso y la zona con prompt, llama a la función y muestra el resultado con un ternario: Datos no 
válidos o Coste del envío: X € con dos decimales. Si el usuario cancela, el resultado es Datos no válidos.*/
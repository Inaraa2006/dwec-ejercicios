/* =====================================================================
   Prueba UD2 · Versión B · Ejercicio 3 · Escribe una función
   Coste de un aparcamiento
   ---------------------------------------------------------------------
   Nombre y apellidos: Inara Mendoza Acosta

   Escribe aquí la función costeAparcamiento(minutos, vehiculo) y el
   programa que la usa, según el enunciado. Documenta la función con JSDoc.
   ===================================================================== */
'use strict';
if (typeof prompt === 'undefined') { require('./_node-prompt.js'); } // solo actúa en Node

// ----- FUNCIÓN -----------------------------------------------------------
/**
 * @param {number} minutos
 * @param {string} vehiculo
 * @returns {number|null}
 */
function costeAparcamiento(minutos, vehiculo) {
  if (typeof minutos !== 'number' || Number.isNaN(minutos) || minutos < 0 || minutos > 1400) {
    return null;
  }

    if (typeof vehiculo !== 'string') {
    return null;
  }

  const vehiculoNormalizado = vehiculo.trim().toLowerCase();

   let tarifaBase;
   if (minutos <= 15) {
      tarifaBase = 0;
   } else if (minutos <= 60) {
      tarifaBase = 1.5;
   } else if (minutos <= 180) {
      tarifaBase = 1.5 + (minutos - 60) * 0.04
   } else {
      tarifaBase = 7.0;
   }

   let multiplicador;
   switch(vehiculoNormalizado) {
      case 'coche':
         multiplicador = 1;
         break;
      case 'moto':
         multiplicador = 0.5;
         break;
      case 'furgoneta':
         multiplicador = 1.5;
         break;
      default:
         return null;
   }

   return tarifaBase * multiplicador;
}

// ----- PROGRAMA ----------------------------------------------------------
const minutosTexto = prompt('Minutos del vehícullo: ');
const vehiculoTexto = prompt('Tipo de vehículo: ');

const minutosNumero = minutosTexto == null || minutosTexto.trim() === '' ? Number.NaN : Number(minutosTexto);
const coste = minutosTexto == null || vehiculoTexto === null ? null : costeAparcamiento(minutosNumero, vehiculoTexto);

console.log(coste === null ? 'Datos no válidos' : `Coste del aparcamiento: ${coste.toFixed(2)} €`);



/* ---------------------------------------------------------------------
   CASOS DE PRUEBA (rellena la columna «obtenido» tras ejecutar)
   minutos | vehiculo     | esperado | obtenido
   --------|--------------|----------|---------
   10      | coche        | 0.00     |
   60      | ' Moto '     | 0.75     |
   90      | coche        | 2.70     |
   200     | furgoneta    | 10.50    |
   1500    | coche        | null     |
   30      | bici         | null     |
   --------------------------------------------------------------------- */



/*• Validación (cláusula de guarda): minutos debe ser un número mayor o igual que 0 y menor o igual que 1440 
(un día); vehiculo debe ser 'coche', 'moto' o 'furgoneta', en cualquier combinación de mayúsculas y con 
espacios alrededor (normalízalo con trim() y toLowerCase()). Si algo no es válido, la función devuelve null y 
no muestra nada por consola. 
• Tarifa base por tiempo (if…else if): hasta 15 minutos → gratis (0 €); hasta 60 minutos → 1,50 €; hasta 180 
minutos → 1,50 € más 0,04 € por cada minuto por encima de 60; más de 180 minutos → 7,00 € (tarifa 
máxima). 
• Multiplicador por vehículo (switch): coche × 1 · moto × 0,5 · furgoneta × 1,5. 
• Devuelve el coste como número (sin redondear). Documenta la función con JSDoc (@param, @returns). 
Programa: pide los minutos y el vehículo con prompt, llama a la función y muestra el resultado con un ternario: Datos 
no válidos o Coste del aparcamiento: X € con dos decimales. Si el usuario cancela, el resultado es Datos no válidos. 
Comprueba estos casos y anota la columna «obtenido» en el comentario final del fichero: */
/*
 * 1. CLASIFICACIÓN DE FUNCIONES PREDEFINIDAS
 *
 * - Funciones globales del lenguaje (se llaman sin objeto delante):
 *   parseFloat, structuredClone, isNaN
 *
 * - Métodos estáticos de objetos nativos (Objeto.metodo()):
 *   Array.isArray, Object.keys, JSON.stringify
 *
 * - Métodos de instancia de los valores (valor.metodo()):
 *   'a'.padStart, [].includes
 *
 * - Funciones del navegador (BOM y DOM):
 *   setInterval, document.querySelector
 */

// -----------------------------------------------------------------------------
// 2. TRES FORMAS DE ESCRIBIR UNA FUNCIÓN (y comprobación de hoisting)
// -----------------------------------------------------------------------------

// Podemos llamar a esBisiesto ANTES de su línea porque es una declaración (hoisting completo):
console.assert(esBisiesto(2024) === true, 'Hoisting: esBisiesto funciona antes de declararse');

// Si descomentamos estas dos llamadas antes de su línea, lanzan ReferenceError:
// diasDelMes(2, 2024);
// celsiusAFahrenheit(0);

/**
 * Comprueba si un año es bisiesto (forma 1: declaración).
 * @param {number} anio
 * @returns {boolean}
 */
function esBisiesto(anio) {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

/**
 * Devuelve el número de días de un mes en un año concreto (forma 2: expresión).
 * @param {number} mes - Mes del 1 al 12.
 * @param {number} anio
 * @returns {number}
 */
const diasDelMes = function (mes, anio) {
  switch (mes) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    case 2:
      return esBisiesto(anio) ? 29 : 28;
    default:
      return 0;
  }
};

/**
 * Convierte grados Celsius a Fahrenheit (forma 3: flecha de una línea).
 * @param {number} celsius
 * @returns {number}
 */
const celsiusAFahrenheit = (celsius) => celsius * 1.8 + 32;

// -----------------------------------------------------------------------------
// 3. PARÁMETROS: POR DEFECTO, REST Y SPREAD
// -----------------------------------------------------------------------------

/**
 * Calcula el precio final aplicando descuento y después IGIC, redondeado a céntimos.
 * @param {number} base
 * @param {number} [igic=0.07]
 * @param {number} [descuento=0]
 * @returns {number}
 */
function precioFinal(base, igic = 0.07, descuento = 0) {
  const conDescuento = base * (1 - descuento);
  const conImpuesto = conDescuento * (1 + igic);
  return Math.round(conImpuesto * 100) / 100;
}

/**
 * Calcula la media aritmética de los valores recibidos.
 * Si no recibe argumentos, devuelve NaN (0 / 0).
 * @param {...number} valores
 * @returns {number}
 */
function media(...valores) {
  let suma = 0;
  for (const v of valores) {
    suma += v;
  }
  return suma / valores.length;
}

/**
 * Devuelve el máximo de los valores recibidos usando Math.max y spread.
 * @param {...number} valores
 * @returns {number}
 */
function maximoDe(...valores) {
  return Math.max(...valores);
}

// -----------------------------------------------------------------------------
// 4. FUNCIONES PURAS DESDE LA UD2 (sin prompt ni console.log dentro)
// -----------------------------------------------------------------------------

/**
 * Convierte kilómetros a metros, millas terrestres y millas náuticas.
 * @param {number} km
 * @returns {{ metros: number, millas: number, millasNauticas: number }}
 */
function convertirKm(km) {
  return {
    metros: km * 1000,
    millas: Math.round(km * 0.621371 * 1000) / 1000,
    millasNauticas: Math.round(km * 0.539957 * 1000) / 1000,
  };
}

/**
 * Convierte una cantidad total de segundos en formato 'h:mm:ss'.
 * @param {number} segundos
 * @returns {string}
 */
function segundosAHms(segundos) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segs = segundos % 60;
  return `${horas}:${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
}

/**
 * Calcula el desglose mensual aproximado de una nómina a partir del bruto anual.
 * @param {number} brutoAnual
 * @param {number} [pagas=12]
 * @param {number} [tipoIrpf=0.15]
 * @param {number} [tipoSs=0.0635]
 * @returns {{ bruto: number, irpf: number, ss: number, neto: number }}
 */
function calcularNomina(brutoAnual, pagas = 12, tipoIrpf = 0.15, tipoSs = 0.0635) {
  const bruto = Math.round((brutoAnual / pagas) * 100) / 100;
  const irpf = Math.round(bruto * tipoIrpf * 100) / 100;
  const ss = Math.round(bruto * tipoSs * 100) / 100;
  const neto = Math.round((bruto - irpf - ss) * 100) / 100;
  return { bruto, irpf, ss, neto };
}

// -----------------------------------------------------------------------------
// 5. EL ERROR SILENCIOSO
// -----------------------------------------------------------------------------

/*
 * Versión con error silencioso (sin return):
 * function areaSinReturn(base, altura) {
 *   base * altura;
 * }
 * Explicación: Al omitir `return`, JavaScript evalúa `base * altura` pero descarta
 * el resultado y devuelve `undefined` sin lanzar ningún error.
 */

/**
 * Calcula el área de un rectángulo.
 * @param {number} base
 * @param {number} altura
 * @returns {number}
 */
function area(base, altura) {
  return base * altura;
}

// -----------------------------------------------------------------------------
// 6. OBJETO DESDE FLECHA
// -----------------------------------------------------------------------------

/*
 * Versión sin paréntesis:
 * const crearPuntoMalo = (x, y) => { x, y };
 * Explicación: Devuelve `undefined` porque JavaScript interpreta las llaves `{ ... }`
 * como el bloque de código de la función y no como un objeto literal.
 */

/**
 * Crea un punto en el plano con coordenadas x e y.
 * @param {number} x
 * @param {number} y
 * @returns {{ x: number, y: number }}
 */
const crearPunto = (x, y) => ({ x, y });

// -----------------------------------------------------------------------------
// BATERÍA DE PRUEBAS (al menos dos console.assert por función)
// -----------------------------------------------------------------------------

// esBisiesto
console.assert(esBisiesto(2024) === true, 'esBisiesto: 2024 es bisiesto');
console.assert(esBisiesto(1900) === false, 'esBisiesto: 1900 no es bisiesto (límite siglo)');
console.assert(esBisiesto(2000) === true, 'esBisiesto: 2000 es bisiesto (múltiplo de 400)');

// diasDelMes
console.assert(diasDelMes(2, 2024) === 29, 'diasDelMes: febrero bisiesto');
console.assert(diasDelMes(2, 2023) === 28, 'diasDelMes: febrero no bisiesto');
console.assert(diasDelMes(4, 2026) === 30, 'diasDelMes: abril tiene 30 días');
console.assert(diasDelMes(13, 2026) === 0, 'diasDelMes: mes inválido devuelve 0');

// celsiusAFahrenheit
console.assert(celsiusAFahrenheit(0) === 32, 'celsiusAFahrenheit: 0 °C = 32 °F');
console.assert(celsiusAFahrenheit(100) === 212, 'celsiusAFahrenheit: 100 °C = 212 °F');

// precioFinal
console.assert(precioFinal(100) === 107, 'precioFinal: IGIC por defecto 7%');
console.assert(precioFinal(100, 0.07, 0.2) === 85.6, 'precioFinal: 20% descuento + 7% IGIC');
console.assert(precioFinal(0) === 0, 'precioFinal: base 0');

// media
console.assert(media(4, 6, 8) === 6, 'media: caso normal');
console.assert(Number.isNaN(media()), 'media: sin argumentos devuelve NaN');

// maximoDe
console.assert(maximoDe(3, 9, 4) === 9, 'maximoDe: caso normal');
console.assert(maximoDe(-10, -3, -25) === -3, 'maximoDe: números negativos');

// convertirKm
const dist = convertirKm(10);
console.assert(dist.metros === 10000 && dist.millas === 6.214, 'convertirKm: 10 km');
console.assert(convertirKm(0).metros === 0, 'convertirKm: 0 km');

// segundosAHms
console.assert(segundosAHms(3661) === '1:01:01', 'segundosAHms: 3661s -> 1:01:01');
console.assert(segundosAHms(0) === '0:00:00', 'segundosAHms: 0s -> 0:00:00');

// calcularNomina
const nomina = calcularNomina(24000, 12);
console.assert(nomina.bruto === 2000 && nomina.irpf === 300 && nomina.ss === 127 && nomina.neto === 1573, 'calcularNomina: 24000 en 12 pagas');
console.assert(calcularNomina(0, 12).neto === 0, 'calcularNomina: bruto 0');

// area
console.assert(area(5, 4) === 20, 'area: 5x4 = 20');
console.assert(area(0, 10) === 0, 'area: lado 0');

// crearPunto
const pt1 = crearPunto(3, -2);
console.assert(pt1.x === 3 && pt1.y === -2, 'crearPunto: (3, -2)');
const pt2 = crearPunto(0, 0);
console.assert(pt2.x === 0 && pt2.y === 0, 'crearPunto: origen (0, 0)');
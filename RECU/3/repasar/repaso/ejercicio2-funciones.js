// Recuperación UD3 · Ejercicio 2 c), d) y e) · Escribe funciones
// Nombre y apellidos:
'use strict';

// Completa el cuerpo de las tres funciones y escribe encima de cada una su JSDoc
// (descripción, @param y @returns con tipos). No cambies nombres ni parámetros.
// Las funciones NO escriben en la consola ni en la página: devuelven el resultado.
// Abre ejercicio2-funciones.html con Live Server: la consola muestra OK o FALLA.

const IDIOMA = 'es-ES';
const IGIC = 0.07;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

/**
 * Construye una fecha en hora local a partir de una cadena 'AAAA-MM-DD'
 * o devuelve null si el formato o la fecha no son válidos.
 * @param {string} textoFecha Cadena con formato 'AAAA-MM-DD'.
 * @returns {Date|null} Fecha local o null si no es válida.
 */
function parsearFechaLocal(textoFecha) {
  if (typeof textoFecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(textoFecha)) {
    return null;
  }

  const anio = Number(textoFecha.slice(0, 4));
  const mes = Number(textoFecha.slice(5, 7)) - 1;
  const dia = Number(textoFecha.slice(8, 10));

  if (mes < 0 || mes > 11 || dia < 1 || dia > 31) {
    return null;
  }

  const fecha = new Date(anio, mes, dia);
  if (
    Number.isNaN(fecha.getTime()) ||
    fecha.getFullYear() !== anio ||
    fecha.getMonth() !== mes ||
    fecha.getDate() !== dia
  ) {
    return null;
  }

  return fecha;
}

// ----- c) iniciales(nombreCompleto) ---------------------------------------
/**
 * Devuelve la inicial en mayúscula de cada palabra seguida de punto,
 * ignorando espacios sobrantes. Devuelve null si no es texto o está vacío.
 * @param {string} nombreCompleto Nombre completo del usuario.
 * @returns {string|null} Iniciales formateadas (ej. 'J.R.P.') o null.
 */
function iniciales(nombreCompleto) {
  if (typeof nombreCompleto !== 'string') {
    return null;
  }

  const palabras = nombreCompleto.trim().split(/\s+/).filter(Boolean);
  if (palabras.length === 0) {
    return null;
  }

  return `${palabras.map((palabra) => palabra.slice(0, 1).toUpperCase()).join('.')}.`;
}

// ----- d) precioConIgic(base) ---------------------------------------------
/**
 * Calcula el precio aplicando el IGIC (7 %) y lo devuelve formateado en euros
 * según IDIOMA. Devuelve null si `base` no es un número finito mayor o igual a 0.
 * @param {number} base Importe base sin IGIC.
 * @returns {string|null} Importe formateado en euros o null si no es válido.
 */
function precioConIgic(base) {
  if (typeof base !== 'number' || !Number.isFinite(base) || base < 0) {
    return null;
  }

  const total = base * (1 + IGIC);
  return new Intl.NumberFormat(IDIOMA, {
    style: 'currency',
    currency: 'EUR',
  }).format(total);
}

// ----- e) diasEntre(textoInicio, textoFin) ---------------------------------
/**
 * Calcula los días enteros entre dos fechas en formato 'AAAA-MM-DD'
 * (negativo si `textoFin` es anterior a `textoInicio`). Devuelve null si alguna
 * fecha no es válida o no existe.
 * @param {string} textoInicio Fecha inicial en formato 'AAAA-MM-DD'.
 * @param {string} textoFin Fecha final en formato 'AAAA-MM-DD'.
 * @returns {number|null} Número de días redondeado o null si hay error.
 */
function diasEntre(textoInicio, textoFin) {
  const fechaInicio = parsearFechaLocal(textoInicio);
  const fechaFin = parsearFechaLocal(textoFin);

  if (!fechaInicio || !fechaFin) {
    return null;
  }

  return Math.round((fechaFin - fechaInicio) / MS_POR_DIA);
}

// =====================================================================
// PRUEBAS (no modificar)
// =====================================================================
function probar(descripcion, obtenido, esperado) {
  // Intl separa el número y el € con un espacio especial: se normaliza para comparar
  const limpio = typeof obtenido === 'string' ? obtenido.replace(/\s/g, ' ') : obtenido;
  const estado = limpio === esperado ? 'OK   ' : 'FALLA';
  console.log(`${estado} ${descripcion} -> ${limpio} (esperado: ${esperado})`);
}

probar("iniciales('ada lovelace')", iniciales('ada lovelace'), 'A.L.');
probar("iniciales('  josé   ramón  pérez ')", iniciales('  josé   ramón  pérez '), 'J.R.P.');
probar("iniciales('Ada')", iniciales('Ada'), 'A.');
probar("iniciales('   ')", iniciales('   '), null);
probar('iniciales(42)', iniciales(42), null);

probar('precioConIgic(174)', precioConIgic(174), '186,18 €');
probar('precioConIgic(1800)', precioConIgic(1800), '1926,00 €');
probar('precioConIgic(0)', precioConIgic(0), '0,00 €');
probar('precioConIgic(-5)', precioConIgic(-5), null);
probar("precioConIgic('20')", precioConIgic('20'), null);

probar("diasEntre('2026-12-10', '2026-12-25')", diasEntre('2026-12-10', '2026-12-25'), 15);
probar("diasEntre('2026-12-31', '2027-01-01')", diasEntre('2026-12-31', '2027-01-01'), 1);
probar("diasEntre('2026-03-28', '2026-03-30')", diasEntre('2026-03-28', '2026-03-30'), 2);
probar("diasEntre('2026-12-25', '2026-12-10')", diasEntre('2026-12-25', '2026-12-10'), -15);
probar("diasEntre('2026-02-29', '2026-03-10')", diasEntre('2026-02-29', '2026-03-10'), null);
probar("diasEntre('hoy', '2026-03-10')", diasEntre('hoy', '2026-03-10'), null);

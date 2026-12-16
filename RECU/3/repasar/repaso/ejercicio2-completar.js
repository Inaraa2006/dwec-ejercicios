// Recuperación UD3 · Ejercicio 2 a) y b) · Completa el código
// Próximo cumpleaños
// Nombre y apellidos:
'use strict';

// Sustituye cada hueco (① a ⑥) por el código que falta. No cambies nada más.
// Comprobación (hoy, 10/12/2026): 'ada' y 2005-03-15 ->
//   'Hola, Ada. Tu próximo cumpleaños es el lunes, 15 de marzo: faltan 95 días.'

const IDIOMA = 'es-ES';
const MS_POR_DIA = 1000 * 60 * 60 * 24;
const salida = document.getElementById('salida');

// ----- a) ENTRADA Y VALIDACIÓN --------------------------------------------
const nombre = (prompt('Tu nombre:', 'ada') ?? '').trim();
const fechaTexto = prompt('Fecha de nacimiento (AAAA-MM-DD):', '2005-03-15') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = Number(fechaTexto.slice(5, 7)) - 1; // ① ¡ojo! los meses empiezan en 0
const dia = Number(fechaTexto.slice(8, 10));
const nacimiento = new Date(anio, mes, dia); // ② fecha LOCAL construida con anio, mes y dia

// Error si el nombre está vacío, si la fecha es NaN o si ha «desbordado»
// (2005-02-29 se convierte en 1 de marzo: getMonth() ya no coincide con mes)
if (
  // ③ nombre vacío, fecha NaN o desbordada (mes/día/año no coinciden)
  !nombre ||
  Number.isNaN(nacimiento.getTime()) ||
  nacimiento.getFullYear() !== anio ||
  nacimiento.getMonth() !== mes ||
  nacimiento.getDate() !== dia
) {
  salida.textContent = 'Datos no válidos: revisa el nombre y la fecha.';
} else {
  // ----- b) CÁLCULO Y SALIDA ------------------------------------------------
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const proximo = new Date(hoy.getFullYear(), mes, dia);
  if (proximo < hoy) {
    proximo.setFullYear(proximo.getFullYear() + 1); // ④ si este año ya pasó, el próximo es el año que viene
  }
  const dias = Math.round((proximo - hoy) / MS_POR_DIA);
  const formatoFecha = new Intl.DateTimeFormat(IDIOMA, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }); // ⑤ 'lunes, 15 de marzo' (día de la semana, día y mes)
  const nombreBonito = nombre.slice(0, 1).toUpperCase() + nombre.slice(1).toLowerCase(); // ⑥ primera letra en mayúscula y el resto en minúscula

  salida.textContent = `Hola, ${nombreBonito}. Tu próximo cumpleaños es el ` +
    `${formatoFecha.format(proximo)}: faltan ${dias} días.`;
}

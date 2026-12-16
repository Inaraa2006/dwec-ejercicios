// Prueba UD3 · Versión A · Ejercicio 1
// Nombre y apellidos: Inara Mendoza Acosta
'use strict';

// ===== PARTE A · PREDICE Y JUSTIFICA (antes de ejecutar) =====
// Escribe debajo de cada línea qué muestra la consola y una justificación de una
// línea con el concepto de la unidad que lo explica. Después puedes ejecutarlo.

// P1
console.log('  DAW 2026 '.trim().slice(-4).padStart(6, '*'));
// Muestra: **2026
// Porque: trim() limpia extremos, slice(-4) toma los 4 últimos caracteres y 
// padStart(6, '*') rellena por la izquierda hasta 6 (autoboxing sobre primitivo).

// P2
console.log(Math.round(-2.5), Math.floor(-2.5), (2.5).toFixed(0), typeof (2.5).toFixed(0));
// Muestra: -2 -3 3 string
// Porque: Math.round() sube el .5 hacia +∞ (-2), Math.floor() redondea hacia abajo 
// (-3) y toFixed() devuelve una cadena ('3', tipo 'string').

// P3
console.log(new Date(2026, 0, 32).getMonth(), new Date(2026, 0, 32).getDate());
// Muestra: 1 1
// Porque: los meses empiezan en 0 (0 = enero) y el día 32 desborda enero pasando 
// al 1 de febrero (mes 1, día 1).

// P4 (cuatro líneas de salida, en orden)
console.log('A');
setTimeout(() => console.log('B'), 100);
setTimeout(() => console.log('C'), 0);
console.log('D');
// Muestra: A, D, C, B
// Porque: el bucle de eventos ejecuta primero el código síncrono (A y D) y luego 
// los temporizadores según su retardo (C con 0 ms y después B con 100 ms).

// ===== PARTE B · COMPLETA LOS HUECOS ① a ⑧ (sin cambiar nada más) =====

const IDIOMA = 'es-ES';
const IGIC = 0.07;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const precio = Number(prompt('Precio del billete sin IGIC (€):', '45.5'));
const fechaTexto = prompt('Fecha del viaje (AAAA-MM-DD):', '2026-12-18') ?? '';

const anio = Number(fechaTexto.slice(0, 4));
const mes = /* ① */ Number(fechaTexto.slice(5, 7)) - 1; // ¡ojo! los meses empiezan en 0
const dia = Number(fechaTexto.slice(8, 10));
const fechaViaje = /* ② */ new Date(anio, mes, dia); // fecha LOCAL construida con anio, mes y dia

const salida = document.getElementById('salida');

if ( /* ③ */ Number.isNaN(precio) || precio <= 0 || 
Number.isNaN(fechaViaje.getTime()) || fechaViaje.getMonth() !== mes || 
fechaViaje.getDate() !== dia ) {
  salida.textContent = 'Datos no válidos: revisa el precio y la fecha.';
} else {
  const moneda = /* ④ */ new Intl.NumberFormat(IDIOMA, { style: 'currency', currency: 'EUR' }); // UN formateador de euros en IDIOMA
  const formatoFecha = /* ⑤ */ new Intl.DateTimeFormat(IDIOMA, { dateStyle: 'full' }); // formateador con dateStyle 'full' en IDIOMA

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const dias = /* ⑥ */ Math.round((fechaViaje - hoy) / MS_POR_DIA); // días enteros entre hoy y fechaViaje
  const relativo = /* ⑦ */ new Intl.RelativeTimeFormat('es', { numeric: 'auto' }); // 'mañana', 'dentro de 36 días', 'hace 2 días'…

  // ⑧ Escribe en los tres párrafos con textContent:
  //   #precio → 'Precio: 45,50 € (con IGIC: 48,69 €)'
  //   #fecha  → 'Salida: viernes, 18 de diciembre de 2026'
  //   #faltan → 'Viajas dentro de 36 días'
  // y cambia el título de la pestaña a 'Ferry · ' + el precio con IGIC formateado.
  const precioConIgic = precio * (1 + IGIC);
  const precioFormateado = moneda.format(precio);
  const igicFormateado = moneda.format(precioConIgic);

  document.getElementById('precio').textContent = `Precio: ${precioFormateado} (con IGIC: ${igicFormateado})`;
  document.getElementById('fecha').textContent = `Salida: ${formatoFecha.format(fechaViaje)}`;
  document.getElementById('faltan').textContent = `Viajas ${relativo.format(dias, 'day')}`;
  document.title = `Ferry · ${igicFormateado}`;
}

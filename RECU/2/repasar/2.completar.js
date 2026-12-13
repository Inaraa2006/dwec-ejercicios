'use strict';
if (typeof prompt === 'undefined') { require('./_node-prompt.js'); } // solo actúa en Node

// Enunciado a) y b): pide distancia en km (número) y consumo cada 100 km ('6' si cancela con ??).
// Cláusula de guarda: si distancia o consumo no son números positivos, error y no calcula nada.
const distanciaKm = Number(prompt('Distancia en km:'));
const consumoTexto = prompt('Consumo (litros cada 100 km):') ?? '6';
const consumo = Number(consumoTexto);

if (
  Number.isNaN(distanciaKm) ||
  distanciaKm <= 0 ||
  Number.isNaN(consumo) ||
  consumo <= 0
) {
  console.error('Error: la distancia y el consumo deben ser números positivos.');
} else {
  // Enunciado b): litros y minutosTotales ya calculados; sacar horas (Math.trunc),
  // minutos sobrantes (%) en 2 cifras (padStart) y coste combustible con 2 decimales (toFixed).
  const litros = (distanciaKm * consumo) / 100;
  const minutosTotales = Math.round((distanciaKm / VELOCIDAD_MEDIA) * MINUTOS_POR_HORA);
  const horas = Math.trunc(minutosTotales / MINUTOS_POR_HORA);
  const minutosTexto = String(minutosTotales % MINUTOS_POR_HORA).padStart(2, '0');
  const costeTexto = (litros * PRECIO_LITRO).toFixed(2);
  console.log(`Viaje de ${distanciaKm} km: ${litros} l de combustible (${costeTexto} €)`);
  console.log(`A ${VELOCIDAD_MEDIA} km/h tarda ${horas}:${minutosTexto}`);
}

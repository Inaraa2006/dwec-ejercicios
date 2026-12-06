/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 1 · Predice y completa
   SOLUCIÓN (uso exclusivo del profesorado)
   ===================================================================== */
'use strict';

/* ---------------------------------------------------------------------
   PARTE A · PREDICE Y JUSTIFICA
   Debajo de cada fragmento escribe QUÉ MUESTRA la consola y POR QUÉ
   (una línea con el concepto: referencia, copia con spread,
   orden como texto, closure, return olvidado…).
   Mientras la parte B tenga huecos este fichero no se ejecuta: si quieres
   comprobarlo, pega el fragmento en la consola de las DevTools.
   --------------------------------------------------------------------- */

// P1
{
  const a = [3, 1, 2];
  const b = a;
  b.push(4);
  console.log(a.length, a === b);
}
// Salida: 4 true
// Porque: b no es una copia, es otra referencia al mismo array; push lo modifica para los dos.

// P2
{
  const c = ['x', 'y'];
  const d = [...c];
  d.push('z');
  console.log(c.length, c === d);
}
// Salida: 2 false
// Porque: [...c] crea un array nuevo (copia superficial); modificar d no afecta a c.

// P3
{
  console.log([20, 3, 100].toSorted());
}
// Salida: [ 100, 20, 3 ]
// Porque: sin comparador ordena como texto ('100' < '20' < '3').

// P4
{
  function crear() {
    let n = 0;
    return () => {
      n += 1;
      return n;
    };
  }
  const s = crear();
  const t = crear();
  s();
  s();
  console.log(s(), t());
}
// Salida: 3 1
// Porque: closure: cada llamada a crear() tiene su propia n; s va por 3 y t empieza en 1.

// P5
{
  console.log([1, 2, 3].map((x) => { x * 10; }));
}
// Salida: [ undefined, undefined, undefined ]
// Porque: flecha con llaves sin return devuelve undefined en cada elemento.

/* ---------------------------------------------------------------------
   PARTE B · COMPLETA LOS HUECOS
   Sustituye cada hueco ① … ⑤ por el código que falta, SIN cambiar
   nada más. Usa el método de array que se indica. Sin bucles for.
   Datos: alquileres.js (importe de un alquiler = horas × precioHora).
   --------------------------------------------------------------------- */

// ① Array con el importe de cada alquiler (map)
const importes = alquileres.map((a) => a.horas * a.precioHora);

// ② Suma de todos los importes (reduce, con valor inicial)
const totalFacturado = importes.reduce((suma, importe) => suma + importe, 0);

// ③ Solo los alquileres pagados (filter)
const pagados = alquileres.filter((a) => a.pagado);

// ④ ¿Hay algún alquiler de más de 5 horas? (some)
const hayLargos = alquileres.some((a) => a.horas > 5);

// ⑤ Copia ordenada por horas, de más a menos, SIN mutar alquileres (toSorted)
const porHoras = alquileres.toSorted((a, b) => b.horas - a.horas);

console.log('Importes:', importes);
console.log('Total facturado:', totalFacturado);
console.log('Pagados:', pagados.length);
console.log('¿Alguno de más de 5 h?:', hayLargos);
console.log('El más largo:', porHoras[0].id, '· primero original:', alquileres[0].id);

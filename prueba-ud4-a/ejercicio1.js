/* =====================================================================
   Prueba práctica UD4 · Versión A · Ejercicio 1 · Predice y completa
   Nombre y apellidos:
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
// Porque: Aquí vemos un caso de referencia y al añadirle un número
// a b e indicar que b y a son iguales, devuelve true a === b.

// P2
{
  const c = ['x', 'y'];
  const d = [...c];
  d.push('z');
  console.log(c.length, c === d);
}
// Salida: 2 false
// Porque: Devuelve 2 porque el tamaño del array de c es 2
// y d está copiando el array c con spread (...c), pero también le 
// está añadiendo z luego al hacer push, por eso devuelve false.

// P3
{
  console.log([20, 3, 100].toSorted());
}
// Salida: [100, 20, 3]
// Porque: Recibe orden como texto .toSorted y ordena el array 
//devolviendo un array tambien.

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
// Porque: Es un bucle.

// P5
{
  console.log([1, 2, 3].map((x) => { x * 10; }));
}
// Salida: [undefined, undefined, undefined]
// Porque: Al olvidar el return y usar map, sabe que devuelve un
//array, pero no puede realizar la operación para devolver los datos.

/* ---------------------------------------------------------------------
   PARTE B · COMPLETA LOS HUECOS
   Sustituye cada hueco ① … ⑤ por el código que falta, SIN cambiar
   nada más. Usa el método de array que se indica. Sin bucles for.
   Datos: alquileres.js (importe de un alquiler = horas × precioHora).
   --------------------------------------------------------------------- */

// ① Array con el importe de cada alquiler (map)
const importes = alquileres.map(a => a.horas * a.precioHora);/* ① */;

// ② Suma de todos los importes (reduce, con valor inicial)
//const totalFacturado = importes.reduce(importes++);/* ② */;

// ③ Solo los alquileres pagados (filter)
const pagados = alquileres.filter(a => a.pagado === true);/* ③ */;

// ④ ¿Hay algún alquiler de más de 5 horas? (some)
const hayLargos = alquileres.some(a => a.horas > 5);/* ④ */;

// ⑤ Copia ordenada por horas, de más a menos, SIN mutar alquileres (toSorted)
const porHoras = alquileres.toSorted((a, b) => b[1] - a[1]);
/* ⑤ */;

console.log('Importes:', importes);
//console.log('Total facturado:', totalFacturado);
console.log('Pagados:', pagados.length);
console.log('¿Alguno de más de 5 h?:', hayLargos);
console.log('El más largo:', porHoras[0].id, '· primero original:', alquileres[0].id);

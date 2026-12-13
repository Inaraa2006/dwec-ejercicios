# Prueba UD2 · Versión B · Respuestas del ejercicio 1

**Nombre y apellidos:**

Rellena la tabla con lo que muestra la consola (o el error que da) y una justificación de una línea con el concepto de la unidad (hoisting, zona muerta temporal, ámbito de bloque, sombreado, coerción, *falsy*, `??`…).

| Fragmento | Salida de la consola (o error) | Justificación |
|-----------|--------------------------------|---------------|
| F1 | `3`<br>`ReferenceError: j is not defined` | `var` no respeta el ámbito de bloque (`i` queda accesible fuera del `for` con valor `3`), mientras que `let` sí tiene ámbito de bloque y `j` desaparece al terminar el bucle. |
| F2 | `ReferenceError: Cannot access 'x' before initialization` | El `let x = 2` dentro del bloque crea una variable local que sombrea a la exterior y queda en la zona muerta temporal (TDZ) hasta su declaración. |
| F3 | `alto`<br>`TypeError: Assignment to constant variable.` | El `const nivel` del bloque interno queda en su ámbito (sombreado), por lo que fuera vale `'alto'`, pero intentar reasignar una `const` lanza `TypeError`. |
| F4 | `12`<br>`'345'`<br>`'75'` | Por coerción de tipos, `*` convierte a número (`3 * 4 = 12`), mientras que `+` concatena si algún operando es texto (`'3' + 4 + 5` concatena todo y `3 + 4 + '5'` suma primero `7` y luego concatena `'5'`). |
| F5 | `'anónimo'`<br>`''`<br>`'anónimo'` | `''` es *falsy* (por eso `||` devuelve `'anónimo'`), pero `??` (coalescencia nula) solo sustituye `null` o `undefined`, respetando `''`. |

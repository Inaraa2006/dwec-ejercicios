# Prueba UD2 · Versión A · Respuestas del ejercicio 1

**Nombre y apellidos:** Inara Mendoza Acosta

Rellena la tabla con lo que muestra la consola (o el error que da) y una justificación de una línea con el concepto de la unidad (hoisting, zona muerta temporal, ámbito de bloque, sombreado, coerción, *falsy*, `??`…).

| Fragmento | Salida de la consola (o error) | Justificación |
|-----------|--------------------------------|---------------|
| F1 | `undefined`<br>`12` | Con `var`, la declaración sube por *hoisting* con valor inicial `undefined` antes de ejecutarse el primer `console.log`, y pasa a `12` tras la asignación. |
| F2 | `ReferenceError: Cannot access 'precio' before initialization` | Aunque `let` sufre *hoisting*, permanece en la zona muerta temporal (TDZ) hasta su declaración, por lo que leerlo antes lanza `ReferenceError`. |
| F3 | `interior`<br>`exterior` | La variable `nivel` declarada con `let` dentro del bloque tiene ámbito de bloque y sombrea a la exterior sin modificar `'exterior'` fuera del bloque. |
| F4 | `'53'`<br>`2`<br>`true` | Por coerción de tipos, `+` concatena si hay cadena (`'53'`), `-` convierte a número (`5 - 3 = 2`) y `<` entre cadenas compara códigos Unicode carácter a carácter (`'1'` < `'9'`). |
| F5 | `10`<br>`0` | Como `0` es un valor *falsy*, `||` devuelve `10`, mientras que `??` (coalescencia nula) solo sustituye `null` o `undefined` y conserva `0`. |

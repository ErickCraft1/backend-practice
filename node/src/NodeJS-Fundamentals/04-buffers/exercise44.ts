// Ejercicio 44 — Crear un Buffer desde un array de bytes

// Objetivo: comprender cómo se construye un Buffer a partir de valores numéricos.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Declara un array llamado bytes con los valores [72, 111, 108, 97].
// 3. Crea un Buffer utilizando Buffer.from() y el array anterior.
// 4. Muestra el contenido del Buffer.
// 5. Muestra su longitud.
// 6. Convierte el Buffer a texto utilizando toString().
// 7. Muestra el tipo de dato del Buffer utilizando typeof.
// 8. Realiza el ejercicio en exercise44.ts, dentro de 04-buffers/.
// 9. No instales dependencias.

// Pistas:
// - Buffer.from() también acepta arrays de números.
// - Cada número representa un byte.
// - Recuerda que un byte puede representar valores entre 0 y 255.

import { Buffer } from 'node:buffer';

const bytes = [72, 111, 108, 97];  // representa la palabra "Hola" en ASCII
const buffer = Buffer.from(bytes);

console.log(`Contenido del Buffer: ${buffer}`);
console.log(`Longitud del Buffer: ${buffer.length}`);

const txt = buffer.toString();
console.log(`Buffer convertido a texto: ${txt}`);
console.log(`Tipo de dato del Buffer: ${typeof buffer}`);
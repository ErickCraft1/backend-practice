// Ejercicio 49 — Copiar datos con copy()

// Objetivo: aprender a copiar bytes de un Buffer hacia otro.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer llamado source a partir del texto "Node.js".
// 3. Crea un Buffer llamado target con espacio suficiente para almacenar los datos de source.
// 4. Utiliza el método copy() para copiar los datos de source hacia target.
// 5. Muestra el contenido original de source.
// 6. Muestra el contenido de target después de la copia.
// 7. Modifica el primer byte de source.
// 8. Muestra nuevamente ambos Buffers.
// 9. Realiza el ejercicio en exercise49.ts, dentro de 04-buffers/.
// 10. No instales dependencias.

// Pistas:
// - Puedes crear un Buffer vacío con Buffer.alloc().
// - Utiliza source.length para determinar el espacio necesario.
// - copy() copia los bytes, no crea una referencia compartida al Buffer original.

import { Buffer } from 'node:buffer';

const source = Buffer.from("Node.js");
const target = Buffer.alloc(source.length);

source.copy(target);

console.log(`Contenido original de source: ${source}`);
console.log(`Contenido de target después de la copia: ${target}`);

// Modificar el primer byte de source
source[0] = 65; // Cambiar 'N' a 'A'

console.log(`Contenido modificado de source: ${source}`);
console.log(`Contenido de target después de modificar source: ${target}`);
// Ejercicio 51 — Inicializar un Buffer con fill()

// Objetivo: aprender a rellenar todas las posiciones de un Buffer con un mismo valor.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer de 10 bytes utilizando Buffer.allocUnsafe().
// 3. Utiliza fill() para rellenar todo el Buffer con el carácter "A".
// 4. Muestra el contenido del Buffer.
// 5. Muestra su longitud.
// 6. Muestra su contenido convertido a texto.
// 7. Modifica la primera posición para que represente la letra "B".
// 8. Muestra nuevamente el contenido del Buffer.
// 9. Realiza el ejercicio en exercise51.ts, dentro de 04-buffers/.
// 10. No instales dependencias.

// Pistas:
// - fill() permite rellenar un Buffer con un valor determinado.
// - Puedes utilizar buffer.fill("A").
// - Recuerda que la letra "B" corresponde al valor decimal 66.

import { Buffer } from 'node:buffer';

const buffer = Buffer.allocUnsafe(10);
buffer.fill("A");

console.log(`Contenido del Buffer: ${buffer}`);
console.log(`Longitud del Buffer: ${buffer.length}`);

const txt = buffer.toString();
console.log(`Buffer convertido a texto: ${txt}`);

buffer[0] = 66;
console.log(`Contenido del Buffer después de modificar la primera posición: ${buffer}`);
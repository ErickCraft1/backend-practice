// Ejercicio 45 — Modificar los valores de un Buffer

// Objetivo: comprender cómo acceder y modificar bytes individuales dentro de un Buffer.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer a partir del texto "Hola".
// 3. Muestra el contenido original del Buffer.
// 4. Modifica el primer byte del Buffer para que represente la letra "C".
// 5. Muestra nuevamente el contenido del Buffer.
// 6. Convierte el Buffer a texto mediante toString() y muestra el resultado.
// 7. Muestra el valor numérico del primer byte.
// 8. Realiza el ejercicio en exercise45.ts, dentro de 04-buffers/.
// 9. No instales dependencias.

// Pistas:
// - Puedes acceder a una posición del Buffer mediante índices, como en un array.
// - Los índices comienzan en 0.
// - La letra "C" en UTF-8 corresponde al byte decimal 67.
// - Puedes modificar un byte mediante una asignación.

import { Buffer } from 'node:buffer';

const buffer = Buffer.from("hola");
console.log(`Contenido original del Buffer: ${buffer}`);

buffer[0] = 67; // Modificar el primer byte para que represente la letra "C"
console.log(`Contenido modificado del Buffer: ${buffer}`);

const txt = buffer.toString();
console.log(`Buffer convertido a texto: ${txt}`);
console.log(`Valor numérico del primer byte: ${buffer[0]}`);
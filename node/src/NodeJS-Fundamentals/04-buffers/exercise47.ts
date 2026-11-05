// Ejercicio 47 — Comparar longitud de texto y longitud en bytes

// Objetivo: comprender por qué la cantidad de caracteres no siempre coincide con la cantidad de bytes.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Declara una constante llamada message con el texto "Hola ñ".
// 3. Muestra la longitud del String mediante message.length.
// 4. Crea un Buffer a partir de message.
// 5. Muestra la longitud del Buffer mediante buffer.length.
// 6. Obtén la cantidad de bytes directamente mediante Buffer.byteLength(message).
// 7. Muestra el contenido del Buffer.
// 8. Realiza el ejercicio en exercise47.ts, dentro de 04-buffers/.
// 9. No instales dependencias.

// Pistas:
// - String.length cuenta unidades de código UTF-16, no bytes.
// - Buffer.length cuenta bytes almacenados.
// - Buffer.byteLength() calcula cuántos bytes ocupa una cadena con una codificación determinada.
// - La codificación predeterminada es UTF-8.

import { Buffer } from 'node:buffer';

const msg = 'Hola ñ';
console.log(`Longitud del String: ${msg.length}`);

const bffr = Buffer.from(msg);
console.log(`Longitud del Buffer: ${bffr.length}`);

const byteLength = Buffer.byteLength(msg);
console.log(`Cantidad de bytes mediante Buffer.byteLength(): ${byteLength}`);

console.log(`Contenido del Buffer: ${bffr}`);
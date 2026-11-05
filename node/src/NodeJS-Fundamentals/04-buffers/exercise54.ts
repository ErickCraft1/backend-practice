// Ejercicio 54 — Comparar UTF-8, hexadecimal y Base64

// Objetivo: comprender que un mismo Buffer puede representarse mediante distintas codificaciones.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer a partir del texto "Node.js".
// 3. Convierte el Buffer a texto utilizando toString('utf-8').
// 4. Convierte el Buffer a hexadecimal utilizando toString('hex').
// 5. Convierte el Buffer a Base64 utilizando toString('base64').
// 6. Muestra las tres representaciones en consola.
// 7. Comprueba si Buffer.byteLength('Node.js') coincide con buffer.length.
// 8. Realiza el ejercicio en exercise54.ts, dentro de 04-buffers/.
// 9. No instales dependencias.

// Pistas:
// - Las tres codificaciones representan los mismos bytes de origen.
// - UTF-8 es la codificación predeterminada de toString().
// - Puedes comparar dos valores numéricos utilizando ===.

import { Buffer } from 'node:buffer';

const bff = Buffer.from("Node.js");
const utf8 = bff.toString('utf-8');
const hex = bff.toString('hex');
const base64 = bff.toString('base64');

console.log(`Representación UTF-8: ${utf8}`);
console.log(`Representación hexadecimal: ${hex}`);
console.log(`Representación Base64: ${base64}`);

const byteLength = Buffer.byteLength('Node.js');
console.log(`Buffer.byteLength('Node.js'): ${byteLength}`);
console.log(`buffer.length: ${bff.length}`);
console.log(`Coinciden: ${byteLength === bff.length}`);
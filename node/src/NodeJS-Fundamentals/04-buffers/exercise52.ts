// Ejercicio 52 — Representar un Buffer en hexadecimal

// Objetivo: comprender cómo representar los bytes de un Buffer mediante diferentes codificaciones.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer a partir del texto "Hola".
// 3. Muestra el Buffer directamente en consola.
// 4. Convierte el Buffer a hexadecimal utilizando toString('hex').
// 5. Convierte el Buffer a base64 utilizando toString('base64').
// 6. Muestra ambas representaciones.
// 7. Convierte la representación hexadecimal nuevamente a un Buffer utilizando Buffer.from().
// 8. Convierte ese nuevo Buffer a texto y muestra el resultado.
// 9. Realiza el ejercicio en exercise52.ts, dentro de 04-buffers/.
// 10. No instales dependencias.

// Pistas:
// - toString() acepta una codificación como argumento.
// - 'hex' representa los bytes mediante caracteres hexadecimales.
// - 'base64' representa los bytes mediante una codificación Base64.
// - Buffer.from() también permite especificar la codificación de entrada.

import { Buffer } from 'node:buffer';

const buffer = Buffer.from('Hola');
console.log(`Buffer original: ${buffer}`);

const hexRepresentation = buffer.toString('hex');
const base64Representation = buffer.toString('base64');
console.log(`Representación en hexadecimal: ${hexRepresentation}`);
console.log(`Representación en base64: ${base64Representation}`);

const bufferFromHex = Buffer.from(hexRepresentation, 'hex');
const txtFromHex = bufferFromHex.toString();
console.log(`Buffer convertido de hexadecimal a texto: ${txtFromHex}`);
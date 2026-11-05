// Ejercicio 53 — Recuperar datos desde Base64

// Objetivo: convertir una cadena Base64 nuevamente a su contenido original.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Declara una constante llamada message con el texto "Node.js Backend".
// 3. Crea un Buffer a partir de message.
// 4. Convierte el Buffer a Base64 utilizando toString('base64').
// 5. Muestra la cadena Base64.
// 6. Crea un nuevo Buffer a partir de la cadena Base64 utilizando Buffer.from().
// 7. Especifica 'base64' como codificación de entrada.
// 8. Convierte el nuevo Buffer a texto mediante toString().
// 9. Muestra el texto recuperado.
// 10. Realiza el ejercicio en exercise53.ts, dentro de 04-buffers/.
// 11. No instales dependencias.

// Pistas:
// - Buffer.from() acepta una cadena y una codificación.
// - Recuerda que Base64 es una codificación, no un mecanismo de cifrado.
// - No necesitas utilizar ciclos ni condicionales.

import { Buffer } from 'node:buffer';

const msg = "Node.js Backend";

const bffr = Buffer.from(msg);
const base64 = bffr.toString('base64');
console.log(`Cadena Base64: ${base64}`);

const newbffr64 = Buffer.from(base64, 'base64');
const txt = newbffr64.toString();
console.log(`Texto recuperado: ${txt}`);
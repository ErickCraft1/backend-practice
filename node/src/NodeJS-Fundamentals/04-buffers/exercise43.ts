// Ejercicio 43 — Crear un Buffer

// Objetivo: crear un Buffer a partir de una cadena de texto y consultar sus propiedades.

// Requisitos:
// 1. Importa Buffer desde el módulo "node".
// 2. Declara una constante llamada message con el texto "Hola Node.js".
// 3. Crea un Buffer utilizando Buffer.from() a partir de message.
// 4. Muestra el contenido del Buffer en la consola.
// 5. Muestra su longitud utilizando la propiedad length.
// 6. Convierte el Buffer nuevamente a texto utilizando toString().
// 7. Realiza el ejercicio en exercise43.ts, dentro de 04-buffers/.
// 8. No instales dependencias.

// Pistas:
// - Buffer.from() permite crear un Buffer a partir de una cadena.
// - Buffer almacena datos binarios.
// - length representa la cantidad de bytes almacenados, no necesariamente la cantidad de caracteres.

import { Buffer } from 'node:buffer';

const message = "Hola Node.js";
const buffer = Buffer.from(message);


// Opcional: mostrar el contenido del Buffer en diferentes formatos
// console.log(buffer);
// console.log([...buffer]);
// console.log(buffer.toJSON());


console.log(`Contenido del Buffer: ${buffer}`);
console.log(`Longitud del Buffer: ${buffer.length}`);

const txt = buffer.toString();
console.log(`Buffer convertido a texto: ${txt}`);
// Ejercicio 46 — Leer bytes individuales de un Buffer

// Objetivo: recorrer un Buffer y consultar los valores numéricos de cada byte.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer a partir del texto "Node".
// 3. Utiliza un bucle for para recorrer todas las posiciones del Buffer.
// 4. Muestra el índice de cada byte.
// 5. Muestra el valor numérico de cada byte.
// 6. Muestra el carácter correspondiente a cada byte.
// 7. Realiza el ejercicio en exercise46.ts, dentro de 04-buffers/.
// 8. No instales dependencias.

// Pistas:
// - Utiliza buffer.length para conocer cuántas posiciones recorrer.
// - Accede a cada byte mediante buffer[i].
// - Puedes convertir un byte en carácter utilizando String.fromCharCode().

import { Buffer } from 'node:buffer';

const buffer = Buffer.from("Node");

for (let i = 0; i < buffer.length; i++) {
    const byteValue = buffer[i];

    const char = String.fromCharCode(byteValue);
    console.log(`Índice: ${i}, Valor numérico: ${byteValue}, Carácter: ${char}`);
}
// Ejercicio 57 — Consumir un Readable Stream con for await...of

// Objetivo: comprender cómo consumir un Stream utilizando iteración asíncrona.

// Requisitos:
// 1. Importa createReadStream desde "node".
// 2. Utiliza el archivo example.txt.
// 3. Crea un Readable Stream con createReadStream().
// 4. Utiliza for await...of para recorrer los chunks.
// 5. Muestra cada chunk convertido a texto.
// 6. Utiliza try/catch para gestionar posibles errores.
// 7. Realiza el ejercicio en exercise57.ts, dentro de 05-streams/.
// 8. No instales dependencias.

// Pistas:
// - for await...of permite recorrer iterables asíncronos.
// - La lectura debe ejecutarse dentro de una función async.
// - Cada chunk recibido será un Buffer si no configuras encoding.

import { createReadStream } from "node:fs";

const filePath = new URL('../example.txt', import.meta.url);
const readableStream = createReadStream(filePath, { highWaterMark: 64 * 1024 });

async function readStream() {
    try {
        for await (const chunk of readableStream) {
            console.log("Chunk recibido:", chunk.toString());
        }
    } catch (error) {
        console.error(
            "Error al leer el archivo:",
            error instanceof Error
                ? error.message
                : error
        )
    }
}

readStream();
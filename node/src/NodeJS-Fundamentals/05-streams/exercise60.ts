// Ejercicio 60 — Transferencia de Streams mediante pipeline()

// Objetivo: comprender cómo pipeline() conecta Streams y gestiona los errores de la transferencia.

// Requisitos:
// 1. Importa createReadStream y createWriteStream desde "node".
// 2. Importa pipeline desde "node/promises".
// 3. Utiliza example.txt como archivo de origen.
// 4. Crea un Readable Stream para leer example.txt.
// 5. Crea un Writable Stream para escribir en output-pipeline.txt.
// 6. Conecta ambos Streams utilizando pipeline().
// 7. Utiliza try/catch para gestionar posibles errores.
// 8. Muestra un mensaje cuando la transferencia haya finalizado correctamente.
// 9. Realiza el ejercicio en exercise60.ts, dentro de 05-streams/.
// 10. No instales dependencias.

// Pistas:
// - pipeline() conecta los Streams y gestiona los errores de toda la cadena.
// - La versión de "node/promises" devuelve una Promise.
// - Investiga qué ocurre cuando la transferencia termina correctamente y cuando falla.

import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

const filePathRead = new URL('../example.txt', import.meta.url);
const filePathWrite = new URL('./output-pipeline.txt', import.meta.url);

const readableStream = createReadStream(filePathRead, { highWaterMark: 64 * 1024 });
const writableStream = createWriteStream(filePathWrite);

async function transferData() {
    try {
        await pipeline(readableStream, writableStream);
        console.log("Transferencia completada exitosamente mediante pipeline().");
    } catch (error) {
        console.error(
            "Error al transferir datos mediante pipeline():",
            error instanceof Error
                ? error.message
                : error
        )
    }
}

transferData();
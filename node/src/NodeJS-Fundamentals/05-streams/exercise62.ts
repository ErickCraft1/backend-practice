// Ejercicio 62 — Transform Stream: procesamiento de líneas

// Objetivo: utilizar Transform para procesar texto línea por línea.

// Requisitos:
// 1. Importa createReadStream y createWriteStream desde "node:fs".
// 2. Importa Transform desde "node:stream".
// 3. Importa pipeline desde "node:stream/promises".
// 4. Lee el contenido de example.txt.
// 5. Crea un Transform Stream que convierta cada línea a mayúsculas y agregue su número de línea al inicio.
// 6. El formato de salida debe ser: "1. CONTENIDO DE LA LÍNEA".
// 7. Escribe el resultado en output-numbered.txt.
// 8. Utiliza pipeline() para conectar los tres Streams.
// 9. Gestiona los errores mediante try/catch.
// 10. Realiza el ejercicio en exercise62.ts, dentro de 05-streams/.
// 11. No instales dependencias.

// Pistas:
// - Un chunk no necesariamente contiene una línea completa.
// - Investiga cómo conservar temporalmente los datos que todavía no forman una línea completa.
// - Investiga el método _flush() de Transform para procesar los datos restantes al finalizar.
// - No asumas que cada llamada a _transform() corresponde a una línea.

import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const filePathRead = new URL('../example.txt', import.meta.url);
const filePathWrite = new URL('./output-numbered.txt', import.meta.url);

const readableStream = createReadStream(filePathRead, { highWaterMark: 64 * 1024 });

let lineNumber = 1;
let bufferedData = '';

const transformStream = new Transform({
    transform(chunk, enc, cb) {
        const data = bufferedData + chunk.toString();
        const lines = data.split('\n');
        bufferedData = lines.pop() || '';
        for (const line of lines) {
            this.push(`${lineNumber}. ${line.toUpperCase()}\n`);
            lineNumber++;
        }
        cb();
    },
    flush(cb) {
        if (bufferedData) {
            this.push(`${lineNumber}. ${bufferedData.toUpperCase()}\n`);
        }
        cb();
    }
})

const writableStream = createWriteStream(filePathWrite);

async function transformData() {
    try {
        await pipeline(readableStream, transformStream, writableStream);
        console.log("Transformación y escritura completadas exitosamente mediante pipeline().");
    }
    catch (error) {
        console.error(
            "Error al transformar datos mediante pipeline():",
            error instanceof Error
                ? error.message
                : error
        )
    }
}

transformData();
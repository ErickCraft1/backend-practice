// Ejercicio 61 — Transform Stream

// Objetivo: comprender cómo transformar datos durante una transferencia entre Streams.

// Requisitos:
// 1. Importa createReadStream y createWriteStream desde "node".
// 2. Importa Transform desde "node".
// 3. Utiliza example.txt como archivo de origen.
// 4. Crea un Readable Stream para leer example.txt.
// 5. Crea un Transform Stream que convierta el contenido recibido a mayúsculas.
// 6. Crea un Writable Stream para escribir el resultado en output-uppercase.txt.
// 7. Conecta los tres Streams utilizando pipeline().
// 8. Gestiona los posibles errores mediante try/catch.
// 9. Muestra un mensaje cuando la transformación y escritura hayan finalizado correctamente.
// 10. Realiza el ejercicio en exercise61.ts, dentro de 05-streams/.
// 11. No instales dependencias.

// Pistas:
// - Investiga el método _transform() de la clase Transform.
// - El método recibe un chunk, encoding y callback.
// - Puedes utilizar chunk.toString() para convertir el Buffer recibido en texto.
// - Investiga cómo enviar el resultado transformado mediante callback().


import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const filePathRead = new URL('../example.txt', import.meta.url);
const filePathWrite = new URL('./output-uppercase.txt', import.meta.url);
const transformStream = new Transform({
    transform(chunk, enc, cb) {
        const upper = chunk.toString().toUpperCase();
        cb(null, upper);
    }
})

async function transformData() {

    try {
        await pipeline(
            createReadStream(filePathRead, { highWaterMark: 64 * 1024 }),
            transformStream,
            createWriteStream(filePathWrite)
        )
        console.log("Transformación y escritura completadas exitosamente mediante pipeline().");
    } catch (error) {
        console.error(
            "Error al transformar datos mediante pipeline():",
            error instanceof Error
                ? error.message
                : error
        )
    }
}

transformData();
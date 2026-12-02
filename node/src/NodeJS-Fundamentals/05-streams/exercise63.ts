// Ejercicio 63 — StringDecoder y Streams

// Objetivo: comprender cómo StringDecoder evita problemas con caracteres UTF-8 divididos entre chunks.

// Requisitos:
// 1. Importa createReadStream desde "node:fs".
// 2. Importa Transform desde "node:stream".
// 3. Importa StringDecoder desde "node:string_decoder".
// 4. Importa pipeline desde "node:stream/promises".
// 5. Lee example.txt mediante createReadStream.
// 6. Crea una instancia de StringDecoder utilizando UTF-8.
// 7. Crea un Transform Stream que convierta los chunks recibidos en texto utilizando StringDecoder.
// 8. Convierte el texto recibido a mayúsculas.
// 9. Implementa _flush() para procesar cualquier carácter UTF-8 pendiente.
// 10. Escribe el resultado en output-decoded.txt.
// 11. Gestiona los errores mediante try/catch y pipeline().
// 12. Realiza el ejercicio en exercise63.ts, dentro de 05-streams/.
// 13. No instales dependencias.

// Pistas:
// - Investiga los métodos decoder.write() y decoder.end().
// - decoder.write() recibe un Buffer y devuelve texto.
// - decoder.end() procesa los bytes que hayan quedado pendientes.
// - No confundas StringDecoder con Buffer.toString().

import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { StringDecoder } from "node:string_decoder";
import { pipeline } from "node:stream/promises";

const filePathRead = new URL('../example.txt', import.meta.url);
const filePathWrite = new URL('./output-decoded.txt', import.meta.url);

const readableStream = createReadStream(filePathRead, { highWaterMark: 64 * 1024 });
const writableStream = createWriteStream(filePathWrite);

const decoder = new StringDecoder('utf-8');

const transformStream = new Transform({
    transform(chunk, enc, cb) {
        const decodedText = decoder.write(chunk);
        this.push(decodedText.toUpperCase());
        cb();
    },
    flush(cb) {
        const remainingText = decoder.end();
        if (remainingText) {
            this.push(remainingText.toUpperCase());
        }
        cb();
    }
});

async function decodeData() {
    try {
        await pipeline(readableStream, transformStream, writableStream);
        console.log("Decodificación y escritura completadas exitosamente mediante pipeline().");
    } catch (error) {
        console.error(
            "Error al decodificar datos mediante pipeline():",
            error instanceof Error
                ? error.message
                : error
        )
    }
}

decodeData();
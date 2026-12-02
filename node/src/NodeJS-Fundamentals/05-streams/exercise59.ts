// Ejercicio 59 — Transferir datos entre Streams con pipe()

// Objetivo: comprender cómo conectar un Readable Stream con un Writable Stream.

// Requisitos:
// 1. Importa createReadStream y createWriteStream desde "node".
// 2. Utiliza example.txt como archivo de origen.
// 3. Crea un Readable Stream para leer example.txt.
// 4. Crea un Writable Stream para escribir en output-copy.txt.
// 5. Conecta ambos Streams utilizando pipe().
// 6. Escucha el evento "finish" del Writable Stream.
// 7. Escucha el evento "error" para gestionar posibles errores.
// 8. Realiza el ejercicio en exercise59.ts, dentro de 05-streams/.
// 9. No instales dependencias.

// Pistas:
// - pipe() conecta la salida del Readable con la entrada del Writable.
// - No necesitas utilizar manualmente los eventos "data" y "end".
// - pipe() gestiona el flujo de datos y ayuda a controlar el backpressure.

import { createReadStream, createWriteStream } from "node:fs";

const filePathRead = new URL('../example.txt', import.meta.url);
const filePathWrite = new URL('./output-copy.txt', import.meta.url);

/* Primera solución */

// const readableStream = createReadStream(filePathRead, { highWaterMark: 64 * 1024 });

// const writableStream = createWriteStream(filePathWrite);

// // 1. Conectar el Readable Stream con el Writable Stream utilizando pipe() para transferir datos de example.txt a output-copy.txt.

// readableStream.on("error", (error) => {
//     console.error(
//         "Error al leer el archivo de origen:",
//         error instanceof Error
//             ? error.message
//             : error
//     )
// });

// readableStream.pipe(writableStream);

// // 2. Registrar listeners para los eventos "finish" y "error" del Writable Stream para confirmar la transferencia o gestionar errores.
// writableStream.on("finish", () => {
//     console.log("Transferencia completada exitosamente.");
// });

// // 3. Registrar listener para el evento "error" que indique si hubo algún problema durante la transferencia de datos.
// writableStream.on("error", (error) => {
//     console.error(
//         "Error al transferir datos entre Streams:",
//         error instanceof Error
//             ? error.message
//             : error
//     )
// });

/** Segunda solución */

createReadStream(filePathRead)

    .on("error", (error) => {
        console.error(
            "Error al leer el archivo de origen:",
            error instanceof Error
                ? error.message
                : error
        )
    })

    // 1. Conectar el Readable Stream con el Writable Stream utilizando pipe() para transferir datos de example.txt a output-copy.txt.
    .pipe(createWriteStream(filePathWrite))

    // 2. Registrar listeners para los eventos "finish" y "error" del Writable Stream para confirmar la transferencia o gestionar errores.
    .on("finish", () => {
        console.log("Transferencia completada exitosamente.");
    })

    // 3. Registrar listener para el evento "error" que indique si hubo algún problema durante la transferencia de datos.
    .on("error", (error) => {
        console.error(
            "Error al transferir datos entre Streams:",
            error instanceof Error
                ? error.message
                : error
        )
    })
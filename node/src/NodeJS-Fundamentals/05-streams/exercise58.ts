// Ejercicio 58 — Crear un Writable Stream

// Objetivo: escribir información progresivamente en un archivo utilizando createWriteStream().

// Requisitos:
// 1. Importa createWriteStream desde "node".
// 2. Crea un archivo llamado output.txt dentro de 05-streams/.
// 3. Crea un Writable Stream mediante createWriteStream().
// 4. Utiliza write() para escribir al menos tres mensajes diferentes.
// 5. Utiliza end() para indicar que terminaste de enviar datos.
// 6. Escucha el evento "finish" para confirmar que terminó la escritura.
// 7. Escucha el evento "error" para gestionar posibles errores.
// 8. Realiza el ejercicio en exercise58.ts, dentro de 05-streams/.
// 9. No instales dependencias.

// Pistas:
// - write() envía datos al Writable Stream.
// - end() indica que no enviarás más datos.
// - finish se emite cuando todos los datos han sido procesados por el Stream.

import { createWriteStream } from "node:fs";

const filePath = new URL('./output.txt', import.meta.url);
const writableStream = createWriteStream(filePath);

// 1. Registrar listener para el evento "finish" que indique que la escritura ha finalizado correctamente.
writableStream.on("finish", () => {
    console.log("Escritura completada exitosamente.");
})

writableStream.on("error", (error) => {
    console.error(
        "Error al escribir en el archivo:",
        error instanceof Error
            ? error.message
            : error
    )
})

// 2. Enviar datos al Writable Stream utilizando write() para escribir al menos tres mensajes diferentes.
writableStream.write("Primer mensaje\n");
writableStream.write("Segundo mensaje\n");
writableStream.write("Tercer mensaje\n");

// 3. Finalizar escritura con end() para indicar que no se enviarán más datos.
writableStream.end();


// La regla práctica es:
// 1. Crear el Stream.
// 2. Registrar los listeners.
// 3. Enviar o consumir datos.
// 4. Finalizar cuando corresponda.
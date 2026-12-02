// Ejercicio 56 — Crear un Readable Stream

// Objetivo: leer un archivo progresivamente utilizando createReadStream().

// Requisitos:
// 1. Importa createReadStream desde "node".
// 2. Importa path desde "node" si lo necesitas.
// 3. Utiliza un archivo de texto llamado example.txt.
// 4. Crea un Readable Stream mediante createReadStream().
// 5. Escucha el evento "data" para recibir los fragmentos (chunks).
// 6. Muestra cada fragmento recibido en consola.
// 7. Escucha el evento "end" para indicar que terminó la lectura.
// 8. Escucha el evento "error" para gestionar posibles errores.
// 9. Realiza el ejercicio en exercise56.ts, dentro de 05-streams/.
// 10. No instales dependencias.

// Pistas:
// - createReadStream() pertenece al módulo "node".
// - Por defecto, los chunks recibidos son objetos Buffer.
// - Puedes utilizar chunk.toString() para mostrar su contenido como texto.
// - Puedes configurar highWaterMark para controlar el tamaño máximo habitual de cada chunk.

import { createReadStream } from "node:fs";

const filePath = new URL('../example.txt', import.meta.url);
const readableStream = createReadStream(filePath, { highWaterMark: 64 * 1024 });


readableStream.on("data", (chunk) => {
    console.log("Chunk recibido:", chunk.toString());
});

readableStream.on("end", () => {
    console.log("Lectura del archivo finalizada.");
});

readableStream.on("error", (err) => {
    console.error("Error al leer el archivo:", err);
});
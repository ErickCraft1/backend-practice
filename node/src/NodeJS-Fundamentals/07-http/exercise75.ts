// Ejercicio 75 — Introducción al módulo node:http

// Objetivo: crear un servidor HTTP básico utilizando el módulo nativo de Node.js.

// Requisitos:
// 1. Importa createServer desde "node:http".
// 2. Crea un servidor utilizando createServer().
// 3. Recibe los parámetros req y res en el callback.
// 4. Configura el código de estado HTTP en 200.
// 5. Configura el encabezado Content-Type como text/plain.
// 6. Devuelve el mensaje "Hola desde Node.js HTTP".
// 7. Inicia el servidor utilizando listen() en el puerto 3000.
// 8. Muestra un mensaje en consola indicando que el servidor está escuchando.
// 9. Realiza el ejercicio en exercise75.ts, dentro de 07-http/.
// 10. No instales dependencias adicionales.

// Pistas:
// - createServer() recibe una función callback.
// - res permite configurar y enviar la respuesta HTTP.
// - listen() inicia el servidor y lo pone a la escucha de solicitudes.
// - Puedes utilizar http://localhost:3000 para probarlo desde el navegador.

import { createServer } from 'node:http';

const server = createServer((req, res) => {
    // Define el estado y el tipo de contenido antes de enviar el cuerpo.
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hola desde Node.js HTTP');
})
server.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});
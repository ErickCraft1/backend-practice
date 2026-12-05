// Ejercicio 76 — Método y URL de la solicitud HTTP

// Objetivo:
// Identificar el método HTTP y la ruta solicitada por el cliente.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Muestra en consola el método HTTP recibido mediante req.method.
// 3. Muestra en consola la ruta solicitada mediante req.url.
// 4. Responde con un texto que incluya ambos valores.
// 5. Prueba accediendo a http://localhost:3000/ y http://localhost:3000/about.

// Pistas:
// - req.method contiene el método HTTP (GET, POST, etc.).
// - req.url contiene la ruta y, si existen, los parámetros de consulta.
// - No necesitas importar tipos: TypeScript infiere los tipos de req y res.

import { createServer } from "node:http";

const server = createServer((req, res) => {
    // La ruta puede incluir parámetros de consulta, por ejemplo /users?page=1.
    res.writeHead(200, { "Content-Type": "text/plain" });
    console.log(`Método HTTP: ${req.method}`);
    console.log(`Ruta solicitada: ${req.url}`);
    res.end(`Método HTTP: ${req.method}, Ruta solicitada: ${req.url}`);
});

server.listen(3000, () => {
    console.log("Servidor escuchando en http://localhost:3000");
});
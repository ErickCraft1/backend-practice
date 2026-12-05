// Ejercicio 78 — Enrutamiento por método HTTP y ruta

// Objetivo:
// Diferenciar solicitudes según su método HTTP y su ruta.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Si el método es GET y la ruta es /users, responde Lista de usuarios.
// 3. Si el método es POST y la ruta es /users, responde Usuario creado.
// 4. Si el método es GET y la ruta es /about, responde Página acerca de nosotros.
// 5. Para cualquier otra combinación de método y ruta, responde Ruta no encontrada con estado HTTP 404.
// 6. Establece el encabezado Content-Type como text/plain.

// Pistas:
// - Consulta req.method y req.url.
// - Necesitarás comprobar ambas propiedades en cada condición.
// - Recuerda enviar una sola respuesta por solicitud.

import { createServer, request } from "node:http";
import { Buffer } from "node:buffer";

const postData = "holii";
const content = { "Content-Type": "text/plain" };
const PORT = 3000;

const server = createServer((req, res) => {
    const { method, url } = req;
    // Cada posición corresponde a una combinación válida de método y ruta.
    const routes = [
        (method === "GET" && url === "/users"),
        (method === "POST" && url === "/users"),
        (method === "GET" && url === "/about")
    ];
    const statusCode = routes.some(Boolean) ? 200 : 404;
    res.writeHead(statusCode, content);
    if (routes[0]) {
        res.end("Lista de usuarios");
    } else if (routes[1]) {
        res.end("Usuario creado");
    } else if (routes[2]) {
        res.end("Página acerca de nosotros");
    } else {
        res.end("Ruta no encontrada");
    }
});

const req = request({
    hostname: "localhost",
    port: PORT,
    path: "/users",
    method: "POST",
    headers: {
        ...content,
        "Content-Length": Buffer.byteLength(postData)
    }
});

// Este cliente de prueba envía un POST /users al servidor local.
server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

req.on("response", (res) => {
    console.log(`Status: ${res.statusCode}`);
    res.setEncoding("utf8");
    res.on("data", (chunk) => {
        console.log(`Respuesta del servidor: ${chunk}`);
    });
});
req.write(postData);
req.end();
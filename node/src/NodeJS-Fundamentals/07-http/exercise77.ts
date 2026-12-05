// Ejercicio 77 — Enrutamiento manual con Node.js HTTP

// Objetivo:
// Crear diferentes rutas utilizando el módulo nativo node:http.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Si req.url es /, responde con Página de inicio.
// 3. Si req.url es /about, responde con Página acerca de nosotros.
// 4. Si req.url es /contact, responde con Página de contacto.
// 5. Para cualquier otra ruta, responde con Ruta no encontrada y estado HTTP 404.
// 6. Establece el encabezado Content-Type como text/plain.

// Pistas:
// - Utiliza if, else if y else.
// - Consulta req.url para identificar la ruta.
// - Utiliza res.writeHead() para establecer el estado HTTP.
// - Cada solicitud debe recibir una única respuesta.

import { createServer } from "node:http";

const server = createServer((req, res) => {
    // El estado es 404 si la URL no coincide con ninguna ruta conocida.
    const statusCode = req.url === "/" || req.url === "/about" || req.url === "/contact" ? 200 : 404;
    res.writeHead(statusCode, { "content-type": "text/plain" });
    if (req.url === "/") {
        res.end("Página de inicio");
    } else if (req.url === "/about") {
        res.end("Página acerca de nosotros");
    } else if (req.url === "/contact") {
        res.end("Página de contacto");
    } else {
        // res.statusCode = 404;
        res.end("Ruta no encontrada");
    }
});

server.listen(3000, () => {
    console.log("Servidor escuchando en http://localhost:3000");
})
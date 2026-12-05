// Ejercicio 79 — Leer el cuerpo de una solicitud POST

// Objetivo:
// Recibir y procesar los datos enviados por un cliente mediante una solicitud POST.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Cuando recibas una solicitud POST en /users, lee el cuerpo de la solicitud.
// 3. Utiliza los eventos data y end para recopilar los datos recibidos.
// 4. Al finalizar la recepción, muestra el contenido en consola.
// 5. Responde con el mensaje Datos recibidos correctamente.
// 6. Para cualquier otra combinación de método y ruta, responde con estado HTTP 404.

// Pistas:
// - req es un Readable Stream.
// - Utiliza req.on("data", ...) para recibir fragmentos de datos (chunks).
// - Utiliza req.on("end", ...) para detectar cuándo terminó la recepción.
// - Puedes acumular los fragmentos en una variable de tipo string.
// - Para probarlo, reutiliza el cliente HTTP del ejercicio anterior.

import { createServer, request } from "node:http";

const postData = "holii";
const content = { "Content-Type": "text/plain" };
const PORT = 3000;


const server = createServer((req, res) => {
    if (req.method === "POST" && req.url === "/users") {
        let body = "";
        req.on('data', (chunk) => {
            // El cuerpo puede llegar en varios fragmentos.
            body += chunk;
            console.log(`Fragmento recibido: ${chunk}`);
        });
        req.on('end', () => {
            // end se dispara cuando ya se recibió el cuerpo completo.
            console.log('Todos los fragmentos han sido recibidos.');
            console.log(`Cuerpo de la solicitud: ${body}`);
            res.writeHead(200, content);
            res.end("Datos recibidos correctamente");
        })
    } else {
        res.statusCode = 404;
        res.end("Ruta no encontrada");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});


const req = request({
    hostname: "localhost",
    port: PORT,
    method: "POST",
    path: "/users",
    headers: {
        ...content,
        "Content-Length": Buffer.byteLength(postData)
    }
}, (res) => {
    console.log(`Status: ${res.statusCode}`);
    res.setEncoding("utf8");
    res.on("data", (chunk) => {
        console.log(`Respuesta del servidor: ${chunk}`);
    });
});
req.write(postData);
req.end();


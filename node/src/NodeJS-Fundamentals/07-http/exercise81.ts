// Ejercicio 81 — Leer y establecer encabezados HTTP

// Objetivo:
// Comprender cómo consultar los encabezados enviados por el cliente y establecer encabezados en la respuesta del servidor.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Acepta solicitudes GET en la ruta /headers.
// 3. Consulta el encabezado User-Agent mediante req.headers.
// 4. Consulta el encabezado Accept mediante req.headers.
// 5. Devuelve ambos valores en la respuesta.
// 6. Establece los encabezados de respuesta Content-Type: application/json y X-Powered-By: Node.js.
// 7. Devuelve la información como JSON utilizando JSON.stringify().
// 8. Para cualquier otra combinación de método y ruta, responde con estado HTTP 404.

// Pistas:
// - Los nombres de los encabezados en req.headers normalmente están en minúsculas.
// - req.headers["user-agent"] y req.headers.accept son formas válidas de acceder a ellos.
// - res.writeHead() permite establecer varios encabezados simultáneamente.
// - El cliente HTTP del ejercicio anterior puede servirte para probarlo.

import { createServer, request } from "node:http";

// interface User {
//     name: string;
//     email: string;
// }

// const postData = JSON.stringify({
//     name: "Juan Pérez",
//     email: "juan.perez@example.com"
// } satisfies User);
const content = { "Content-Type": "application/json" };
// const PORT = 3000;

// const options = {
//     hostname: "localhost",
//     port: PORT,
//     method: "POST",
//     path: "/users",
//     headers: {
//         ...content,
//         "Content-Length": Buffer.byteLength(postData)
//     }
// };

const server = createServer((req, res) => {
    if (req.method === "GET" && req.url === "/headers") {
        // Node normaliza a minúsculas los nombres de encabezado recibidos.
        const userAgent = req.headers["user-agent"];
        const accept = req.headers.accept;
        res.writeHead(200, {
            ...content,
            "X-Powered-By": "Node.js"
        });
        res.end(JSON.stringify({
            userAgent,
            accept
        }));
    } else {
        res.writeHead(404, content);
        res.end(JSON.stringify({ message: "Ruta no encontrada" }));
    }
});

server.listen(3000, () => {
    console.log("Servidor escuchando en http://localhost:3000");
});
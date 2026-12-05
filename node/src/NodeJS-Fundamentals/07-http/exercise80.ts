// Ejercicio 80 — Procesar solicitudes JSON

// Objetivo:
// Recibir datos JSON mediante HTTP y convertirlos en un objeto JavaScript.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Acepta solicitudes POST en la ruta /users.
// 3. Recopila el cuerpo de la solicitud utilizando los eventos data y end.
// 4. Convierte el cuerpo recibido de JSON a un objeto JavaScript mediante JSON.parse().
// 5. Muestra en consola las propiedades name y email del usuario recibido.
// 6. Responde con el mensaje Usuario recibido correctamente.
// 7. Si ocurre un error al interpretar el JSON, responde con estado HTTP 400 y el mensaje JSON inválido.
// 8. Para cualquier otra combinación de método y ruta, responde con estado HTTP 404.

// Pistas:
// - El cliente debe enviar el encabezado Content-Type: application/json.
// - Puedes utilizar JSON.stringify() para preparar los datos del cliente.
// - JSON.parse() puede lanzar una excepción; utiliza try/catch.
// - Recuerda establecer el código de estado antes de enviar la respuesta.

import { createServer, request } from "node:http";

interface User {
    name: string;
    email: string;
}

const postData = JSON.stringify({
    name: "Juan Pérez",
    email: "juan.perez@example.com"
} satisfies User);
const content = { "Content-Type": "application/json" };
const PORT = 3000;

const options = {
    hostname: "localhost",
    port: PORT,
    method: "POST",
    path: "/users",
    headers: {
        ...content,
        "Content-Length": Buffer.byteLength(postData)
    }
};

const server = createServer((req, res) => {
    if (req.method === "POST" && req.url === "/users") {
        let body = "";
        req.on('data', (chunk) => {
            body += chunk;
            console.log(`Fragmento recibido: ${chunk}`);
        });
        req.on('end', () => {
            console.log('Todos los fragmentos han sido recibidos.');
            console.log(`Cuerpo de la solicitud: ${body}`);
            try {
                // JSON.parse lanza una excepción si el cuerpo no contiene JSON válido.
                const user = JSON.parse(body);
                res.writeHead(200, content);
                console.log(`Nombre: ${user.name}`);
                console.log(`Email: ${user.email}`);
                res.end("Usuario recibido correctamente");
            } catch (error) {
                res.statusCode = 400;
                res.end("JSON inválido");
            }
        });
    } else {
        res.writeHead(404, content);
        res.end("Ruta no encontrada");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

const req = request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    res.setEncoding("utf8");
    res.on("data", (chunk) => {
        console.log(`Respuesta del servidor: ${chunk}`);
    });
    res.on("end", () => {
        console.log("No hay más datos en la respuesta.");
    });
});

req.on("error", (e) => {
    console.error(`Error en la solicitud: ${e.message}`);
});

req.write(postData);
req.end();
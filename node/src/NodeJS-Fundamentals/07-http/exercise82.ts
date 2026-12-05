// Ejercicio 82 — API HTTP básica

// Objetivo:
// Integrar los fundamentos de HTTP mediante una pequeña API de usuarios.

// Requisitos:
// 1. Crea un servidor HTTP utilizando createServer().
// 2. Mantén un arreglo de usuarios en memoria.
// 3. Implementa GET /users para devolver todos los usuarios en formato JSON.
// 4. Implementa POST /users para recibir un usuario mediante JSON.
// 5. Recopila el body utilizando los eventos data y end.
// 6. Convierte el JSON recibido mediante JSON.parse() y agrega el usuario al arreglo.
// 7. Responde con estado 201 y el usuario creado en formato JSON.
// 8. Si el JSON es inválido, responde con estado 400.
// 9. Para cualquier otra combinación de método y ruta, responde con estado 404.

// Pistas:
// - Utiliza Content-Type: application/json.
// - Puedes utilizar JSON.stringify() para enviar las respuestas.
// - Recuerda que req es un Readable Stream.
// - Establece el código de estado antes de enviar los encabezados.
// - Puedes reutilizar el cliente HTTP que construiste anteriormente para probarlo.

import { createServer, request } from "node:http";

interface User {
    name: string;
    email: string;
}

// Arreglo para almacenar los usuarios en memoria
const users: User[] = [];

const payload: User[] = [
    {
        name: "Juan Pérez",
        email: "juan.perez@example.com"
    },
    {
        name: "María García",
        email: "maria.garcia@example.com"
    }
];

const postData = JSON.stringify(payload);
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
    if (req.method === "GET" && req.url === "/users") {
        res.writeHead(200, content);
        res.end(JSON.stringify(users));
    } else if (req.method === "POST" && req.url === "/users") {
        let body = "";
        req.on('data', (chunk) => {
            body += chunk;
            console.log(`Fragmento recibido: ${chunk}`);
        });
        req.on('end', () => {
            console.log('Todos los fragmentos han sido recibidos.');
            console.log(`Cuerpo de la solicitud: ${body}`);
            try {
                const user = JSON.parse(body);
                // También permite insertar una lista, como la que envía el cliente de prueba.
                Array.isArray(user) ? users.push(...user) : users.push(user);
                res.writeHead(201, content);
                res.end(JSON.stringify(user));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ message: "JSON inválido" }));
            }
        });
    } else {
        res.writeHead(404, content);
        res.end(JSON.stringify({ message: "Ruta no encontrada" }));
    }
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);

    const req = request(options, (res) => {
        console.log(`Status: ${res.statusCode}`);

        console.log(`Headers: ${JSON.stringify(res.headers)}`);

        res.setEncoding("utf8");

        res.on("data", (chunk) => {
            console.log(`Respuesta del servidor: ${chunk}`);
        });
    });

    req.on("error", (e) => {
        console.error(`Error en la solicitud: ${e.message}`);
    });

    req.write(postData);
    req.end();
});


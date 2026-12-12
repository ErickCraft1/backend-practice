// Ejercicio 89 — HTTP Status Codes

// Objetivo:
// Controlar los códigos de estado HTTP enviados por Express.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa las siguientes rutas:
//    - GET /users: devuelve una lista de usuarios con estado 200.
//    - POST /users: recibe un usuario y responde con estado 201.
//    - GET /not-found: devuelve un mensaje de error con estado 404.
// 3. Utiliza res.status() para establecer los códigos HTTP.
// 4. Utiliza res.json() para enviar las respuestas.
// 5. Comprueba los códigos recibidos desde Postman.

// Pistas:
// - Puedes encadenar res.status(201).json(...).
// - 200 OK: petición procesada correctamente.
// - 201 Created: recurso creado correctamente.
// - 404 Not Found: recurso solicitado no encontrado.

import express, { type Express, type Response, type Request } from 'express';

const app: Express = express();
const PORT = 3000;

app.use(express.json());

interface User {
    name: string;
    email: string;
}

const users: User[] = [];

app.get('/users', (req: Request, res: Response) => {
    res.status(200).json(users);
});

app.post('/users', (req: Request, res: Response) => {
    const user: User | User[] = req.body;
    users.push(...(Array.isArray(user) ? user : [user]));
    res.status(201).json(user);
});

app.get('/not-found', (req: Request, res: Response) => {
    res.status(404).json({ error: 'Resource not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
// Ejercicio 95 — CORS Middleware

// Objetivo:
// Configurar CORS para permitir solicitudes desde un origen específico.

// Requisitos:
// 1. Instala el paquete cors y sus tipos @types/cors.
// 2. Importa cors en tu aplicación Express.
// 3. Configura CORS para permitir solicitudes desde http://localhost:5173.
// 4. Implementa GET /users que devuelva una lista de usuarios.
// 5. Registra el middleware CORS antes de las rutas.
// 6. Comprueba la configuración mediante una petición desde un frontend con Vite o inspeccionando los encabezados de respuesta.

// Pistas:
// - Utiliza app.use(cors({ origin: 'http://localhost:5173' })).
// - Vite utiliza normalmente el puerto 5173 en desarrollo.
// - CORS es una política aplicada por los navegadores; Postman no la bloquea.

import express, { type Express, type Response, type Request } from 'express';
import cors from 'cors';

const app: Express = express();
const PORT = 3000;
const corsPORT = 5173;

interface User {
    id: number;
    name: string;
    email: string;
}

app.use(cors({ origin: `http://localhost:${corsPORT}` }));

const users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' }
];

app.get('/users', (req: Request, res: Response) => {
    res.status(200).json(users);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
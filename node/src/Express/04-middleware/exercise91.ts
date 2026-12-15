// Ejercicio 91 — Introducción a Middleware

// Objetivo:
// Comprender cómo funciona un middleware y cómo interviene en el ciclo de petición-respuesta.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa un middleware global mediante app.use().
// 3. El middleware debe mostrar en consola:
//    - El método HTTP (req.method).
//    - La URL solicitada (req.url).
// 4. Utiliza next() para continuar con el siguiente middleware o ruta.
// 5. Implementa GET / y GET /users.
// 6. Comprueba que el middleware se ejecute antes de ambas rutas.

// Pistas:
// - Un middleware recibe req, res y next.
// - next() permite continuar el flujo de ejecución.
// - Registra app.use() antes de las rutas.
// - No necesitas crear una función por cada ruta.

import express, { type Express, type Response, type Request, type NextFunction } from 'express';

const app: Express = express();
const PORT = 3000;

interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];

const myLogger = (req: Request, res: Response, next: NextFunction): void => {
    console.log(`Method: ${req.method}, URL: ${req.url}`);
    next();
}

app.use(myLogger);

app.get('/', (req: Request, res: Response) => {
    res.status(200).send('Hello, World!');
});

app.get('/users', (req: Request, res: Response) => {
    res.status(200).json(users);
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
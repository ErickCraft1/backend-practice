// Ejercicio 87 — Request Body

// Objetivo:
// Recibir y procesar datos JSON enviados en el cuerpo de una petición HTTP.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Configura el middleware express.json().
// 3. Implementa POST /users.
// 4. Recibe mediante req.body los campos name y email.
// 5. Devuelve los datos recibidos mediante res.json().
// 6. Prueba enviando este JSON desde Postman o Thunder Client:
//    { "name": "Juan", "email": "juan@example.com" }

// Pistas:
// - express.json() permite procesar cuerpos JSON.
// - El middleware debe registrarse antes de las rutas que lo necesitan.
// - req.body contiene los datos procesados.
// - No necesitas utilizar JSON.parse() manualmente.


import express, { type Express, type Response, type Request } from 'express';

const app: Express = express();
const PORT = 3000;

app.use(express.json());

interface User {
    name: string;
    email: string;
}

app.post('/users', (req: Request, res: Response) => {
    const { name, email }: User = req.body;
    res.status(201).json({ name, email });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
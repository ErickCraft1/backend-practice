// Ejercicio 94 — express.urlencoded()

// Objetivo:
// Procesar datos enviados mediante formularios HTML con formato URL-encoded.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Configura express.urlencoded({ extended: true }).
// 3. Implementa POST /users.
// 4. Recibe mediante req.body los campos name y email.
// 5. Devuelve los datos recibidos mediante res.json().
// 6. Prueba desde Postman seleccionando Body → x-www-form-urlencoded.
// 7. Envía estos campos:
//    - name: Juan Pérez
//    - email: juan@example.com

// Pistas:
// - express.urlencoded() procesa cuerpos con formato application/x-www-form-urlencoded.
// - extended: true permite procesar estructuras y objetos anidados.
// - No necesitas utilizar JSON.parse().
// - Recuerda que express.json() y express.urlencoded() procesan formatos diferentes.

import express, { type Express, type Response, type Request } from 'express';

const app: Express = express();
const PORT = 3000;

interface User {
    name: string;
    email: string;
}

app.use(express.urlencoded({ extended: true }));

app.post('/users', (req: Request, res: Response) => {
    const { name, email }: User = req.body;
    res.status(200).json({ name, email });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 
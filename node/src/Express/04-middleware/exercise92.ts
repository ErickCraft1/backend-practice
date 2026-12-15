// Ejercicio 92 — Middleware Condicional

// Objetivo:
// Controlar el flujo de una petición mediante condiciones dentro de un middleware.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa un middleware llamado checkAccess.
// 3. Comprueba si la petición contiene el encabezado x-access-token.
// 4. Si el encabezado existe y su valor es 12345, permite continuar mediante next().
// 5. Si no existe o su valor es incorrecto, responde con estado 401 y un JSON con un mensaje de acceso no autorizado.
// 6. Aplica el middleware únicamente a GET /admin.
// 7. Implementa la ruta para devolver un mensaje de acceso permitido.
// 8. Prueba la ruta desde Postman enviando el encabezado correspondiente.

// Pistas:
// - Puedes acceder al encabezado mediante req.headers['x-access-token'].
// - Utiliza una condición if.
// - Recuerda que next() solo debe ejecutarse cuando se permita continuar.
// - Puedes registrar el middleware directamente en app.get().

import express, { type Express, type Response, type Request, type NextFunction } from 'express';

const app: Express = express();
const PORT = 3000;

const checkAccess = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers['x-access-token'];
    if (token === '12345') {
        next();
    } else {
        res.status(401).json({ message: 'Acceso no autorizado' });
    }
}

app.get('/admin', checkAccess, (req: Request, res: Response) => {
    res.status(200).json({ message: 'Acceso permitido' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
// Ejercicio 93 — Multiple Middleware

// Objetivo:
// Comprender cómo Express ejecuta múltiples middleware en una misma petición.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa tres middleware:
//    - logger: muestra el método HTTP y la URL.
//    - checkAccess: comprueba que el encabezado x-access-token tenga el valor 12345.
//    - requestTime: agrega la fecha y hora actual a res.locals.requestTime.
// 3. Registra los tres middleware en este orden para GET /admin:
//    - logger
//    - checkAccess
//    - requestTime
// 4. Si el token es incorrecto, responde con estado 401.
// 5. Si es correcto, devuelve un JSON con un mensaje de acceso permitido y requestTime.
// 6. Comprueba el orden de ejecución desde la consola.

// Pistas:
// - Puedes pasar varios middleware directamente a app.get().
// - res.locals permite compartir datos entre middleware y el controlador durante una petición.
// - Cada middleware debe llamar a next() para continuar.
// - Si checkAccess responde con 401, los siguientes middleware no se ejecutan.

import express, { type Express, type Response, type Request, type NextFunction } from 'express';

const app: Express = express();
const PORT = 3000;

const logger = (req: Request, res: Response, next: NextFunction): void => {
    console.log(`Method: ${req.method}, URL: ${req.url}`);
    next();
}

const checkAccess = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers['x-access-token'];

    token === '12345'
        ? next()
        : res.status(401).json(
            {
                message: 'Acceso no autorizado'
            }
        );
}

const requestTime = (req: Request, res: Response, next: NextFunction): void => {
    res.locals.requestTime = new Date().toUTCString();
    next();
}

app.get('/admin', logger, checkAccess, requestTime, (req: Request, res: Response) => {
    res.status(200).json(
        {
            message: 'Acceso permitido',
            requestTime: res.locals.requestTime
        }
    );

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
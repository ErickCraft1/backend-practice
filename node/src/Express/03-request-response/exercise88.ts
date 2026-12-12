// Ejercicio 88 — Request Headers

// Objetivo:
// Leer los encabezados HTTP enviados por el cliente y establecer encabezados en la respuesta.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa GET /headers.
// 3. Obtén los siguientes encabezados de la petición:
//    - user-agent
//    - accept
// 4. Devuelve ambos valores mediante res.json().
// 5. Establece el encabezado X-Powered-By con el valor Express API.
// 6. Prueba la ruta desde Postman.

// Pistas:
// - Utiliza req.headers.
// - Puedes acceder a los encabezados mediante req.headers['user-agent'].
// - Utiliza res.set() para establecer un encabezado de respuesta.
// - No confundas los encabezados de la petición con los de la respuesta.


import express, { type Express, type Response, type Request } from 'express';

const app: Express = express();
const PORT = 3000;

app.get('/headers', (req: Request, res: Response) => {
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const accept = req.headers['accept'] || 'Unknown';

    res.set('X-Powered-By', 'Express API');
    res.json({ userAgent, accept });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
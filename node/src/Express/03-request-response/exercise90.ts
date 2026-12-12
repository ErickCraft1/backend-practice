// Ejercicio 90 — Response Headers

// Objetivo:
// Configurar los encabezados HTTP de las respuestas enviadas por Express.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa GET /response.
// 3. Establece el encabezado Content-Type como application/json.
// 4. Establece el encabezado personalizado X-API-Version con el valor 1.0.
// 5. Devuelve un objeto JSON con las propiedades message y version.
// 6. Comprueba los encabezados de respuesta desde Postman.

// Pistas:
// - Utiliza res.set() para configurar encabezados.
// - Puedes encadenar métodos de respuesta.
// - res.json() establece automáticamente Content-Type: application/json, por lo que no necesitas configurarlo manualmente.
// - Puedes inspeccionar los encabezados en la pestaña Headers de Postman.

import express, { type Express, type Response, type Request } from 'express';

const app: Express = express();
const PORT = 3000;
const apiVersion = { 'X-API-Version': '1.0' };

app.get('/response', (req: Request, res: Response) => {
    res.set(apiVersion).status(200).json({ message: 'Hello, World!', version: '1.0' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
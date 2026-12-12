// Ejercicio 85 — Parámetros de ruta

// Ubicación: Express/02-routing/exercise85.ts

// Objetivo:
// Obtener valores dinámicos directamente desde la URL.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa GET /users/:id.
// 3. Obtén el identificador mediante req.params.
// 4. Responde con un mensaje que incluya el ID recibido.
// 5. Prueba con /users/10, /users/25 y /users/100.

// Pistas:
// - :id representa un parámetro dinámico.
// - Consulta req.params.id.
// - Los parámetros de ruta llegan como cadenas (string).

import express from 'express';

const app = express();
const PORT = 3000;

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`Usuario con ID: ${userId}`);
})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
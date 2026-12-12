// Ejercicio 84 — Métodos HTTP en Express

// Ubicación: Express/02-routing/exercise84.ts

// Objetivo:
// Registrar rutas utilizando los principales métodos HTTP de Express.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa GET /users que responda Lista de usuarios.
// 3. Implementa POST /users que responda Usuario creado.
// 4. Implementa PUT /users que responda Usuarios actualizados.
// 5. Implementa DELETE /users que responda Usuarios eliminados.
// 6. Utiliza res.send() para enviar las respuestas.
// 7. Inicia el servidor en el puerto 3000.

// Pistas:
// - Utiliza app.get(), app.post(), app.put() y app.delete().
// - Cada método registra un manejador independiente para la misma ruta.
// - Puedes probar las solicitudes con el cliente HTTP de Node.js que utilizaste anteriormente.

import express from 'express';

const app = express();
const PORT = 3000;

app.get('/users', (req, res) => {
    res.send('Lista de usuarios');
});

app.post('/users', (req, res) => {
    res.send('Usuario creado');
});

app.put('/users', (req, res) => {
    res.send('Usuarios actualizados');
});

app.delete('/users', (req, res) => {
    res.send('Usuarios eliminados');
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
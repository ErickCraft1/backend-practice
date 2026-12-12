// Ejercicio 86 — Query Parameters

// Ubicación: Express/02-routing/exercise86.ts

// Objetivo:
// Obtener parámetros de consulta enviados mediante la URL.

// Requisitos:
// 1. Crea una aplicación Express.
// 2. Implementa GET /users.
// 3. Obtén los parámetros name y age mediante req.query.
// 4. Devuelve ambos valores en una respuesta JSON.
// 5. Prueba con las siguientes URLs:
//    - /users?name=Juan&age=25
//    - /users?name=Maria&age=30
//    - /users?name=Pedro

// Pistas:
// - Utiliza req.query.name y req.query.age.
// - Utiliza res.json() para devolver objetos JSON.
// - Recuerda que los parámetros de consulta pueden estar ausentes.
// - No necesitas utilizar JSON.stringify() manualmente.


import express from 'express';

const app = express();
const PORT = 3000;

interface UserQuery {
    name?: string;
    age?: string;
}

app.get('/users', (req, res) => {
    const { name, age }: UserQuery = req.query;
    // const name = req.query.name;
    // const age = req.query.age;

    res.json({ name, age });
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})
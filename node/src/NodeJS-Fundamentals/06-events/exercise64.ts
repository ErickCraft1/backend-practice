// Ejercicio 64 — Introducción a EventEmitter

// Objetivo: crear un emisor de eventos y escuchar eventos personalizados.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra un listener para un evento llamado "userCreated" utilizando on().
// 4. El listener debe recibir un objeto con name y email.
// 5. Cuando se ejecute el listener, muestra los datos del usuario en consola.
// 6. Emite el evento "userCreated" utilizando emit().
// 7. Envía un objeto con un nombre y un correo electrónico como argumento.
// 8. Realiza el ejercicio en exercise64.ts, dentro de 06-events/.
// 9. No instales dependencias.

// Pistas:
// - on() registra un listener para un evento.
// - emit() ejecuta los listeners registrados para ese evento.
// - Investiga cómo pasar argumentos mediante emit().

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

const data = {
    name: "Juan Pérez",
    email: "juan.perez@example.com"
};

eventEmitter.on('userCreated', (user) => {
    console.log(`Usuario creado: ${user.name}, Email: ${user.email}`);
});

eventEmitter.emit('userCreated', data);
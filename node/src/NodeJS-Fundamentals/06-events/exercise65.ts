// Ejercicio 65 — Múltiples listeners para un evento

// Objetivo: comprender cómo EventEmitter ejecuta varios listeners registrados para el mismo evento.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra tres listeners para el evento "userCreated" utilizando on().
// 4. El primer listener debe mostrar el nombre del usuario.
// 5. El segundo listener debe mostrar su correo electrónico.
// 6. El tercer listener debe mostrar un mensaje indicando que se ha registrado un nuevo usuario.
// 7. Emite el evento "userCreated" una sola vez, enviando un objeto con name y email.
// 8. Realiza el ejercicio en exercise65.ts, dentro de 06-events/.
// 9. No instales dependencias.

// Pistas:
// - Puedes registrar varios listeners utilizando el mismo nombre de evento.
// - Cada listener recibe los argumentos enviados mediante emit().
// - Observa el orden en el que se ejecutan los listeners.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

const user = {
    name: 'Juan Pérez',
    email: 'juan.perez@example.com'
};

// Listener 1
eventEmitter.on('userCreated', (user) => {
    console.log(`Nombre del usuario: ${user.name}`);
});

// Listener 2
eventEmitter.on('userCreated', (user) => {
    console.log(`Correo electrónico del usuario: ${user.email}`);
});

// Listener 3
eventEmitter.on('userCreated', () => {
    console.log('Se ha registrado un nuevo usuario.');
});

// Emitir el evento "userCreated"
eventEmitter.emit('userCreated', user);
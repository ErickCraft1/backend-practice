// Ejercicio 74 — Arquitectura basada en eventos

// Objetivo: simular una arquitectura donde diferentes componentes reaccionan a un mismo evento.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Declara una función registerUser que reciba un usuario con name y email.
// 4. Dentro de registerUser(), emite un evento llamado "userCreated", enviando el usuario.
// 5. Registra tres listeners independientes para "userCreated".
// 6. El primer listener simula el envío de un correo de bienvenida.
// 7. El segundo listener simula el registro de la actividad del usuario.
// 8. El tercer listener simula una notificación al administrador.
// 9. Cada listener debe mostrar un mensaje diferente en consola.
// 10. Registra todos los listeners antes de llamar a registerUser().
// 11. Prueba el sistema registrando dos usuarios.
// 12. Realiza el ejercicio en exercise74.ts, dentro de 06-events/.
// 13. No instales dependencias.

// Pistas:
// - Cada listener representa un componente independiente.
// - registerUser() no debe conocer qué hacen los listeners.
// - No registres los listeners dentro de registerUser().

import { EventEmitter } from "node:events";

interface User {
    name: string;
    email: string;
}

const eventEmitter = new EventEmitter();

eventEmitter.on('userCreated', (user: User) => {
    console.log(`Correo de bienvenida enviado a ${user.name} (${user.email})`);
});

eventEmitter.on('userCreated', (user: User) => {
    console.log(`Actividad del usuario ${user.name} registrada.`);
});

eventEmitter.on('userCreated', (user: User) => {
    console.log(`Notificación enviada al administrador sobre el nuevo usuario ${user.name}.`);
});

function registerUser(user: User) {
    eventEmitter.emit('userCreated', user);
}

const user1: User = {
    name: 'Carlos López',
    email: 'carlos.lopez@example.com'
};

const user2: User = {
    name: 'Ana Torres',
    email: 'ana.torres@example.com'
};

registerUser(user1);
registerUser(user2);
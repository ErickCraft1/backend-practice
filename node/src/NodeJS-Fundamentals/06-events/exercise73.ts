// Ejercicio 73 — Gestión de errores mediante eventos

// Objetivo: implementar un mecanismo de gestión de errores utilizando EventEmitter.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra un listener para el evento "error".
// 4. El listener debe recibir una instancia de Error y mostrar su mensaje.
// 5. Crea una función llamada processUser que reciba un objeto usuario.
// 6. Si el usuario no tiene nombre o correo electrónico, emite el evento "error" con un mensaje descriptivo.
// 7. Si los datos son válidos, emite un evento personalizado llamado "userProcessed".
// 8. Registra un listener para "userProcessed" que muestre los datos del usuario.
// 9. Prueba la función con un usuario válido y otro inválido.
// 10. Realiza el ejercicio en exercise73.ts, dentro de 06-events/.
// 11. No instales dependencias.

// Pistas:
// - Puedes utilizar if para validar los datos.
// - Utiliza emit() para comunicar tanto los errores como los resultados.
// - Recuerda que el evento "error" necesita un listener registrado para evitar que el error se lance sin controlar.

import { EventEmitter } from "node:events";

interface User {
    name?: string;
    email?: string;
}

const eventEmitter = new EventEmitter();

eventEmitter.on('error', (error: Error) => {
    console.error(`Se ha producido un error: ${error.message}`);
});

eventEmitter.on('userProcessed', processedUser => {
    console.log(`Usuario procesado:`, processedUser);
});

function processUser(user: User) {
    if (!user.name || !user.email) {
        eventEmitter.emit('error', new Error('El usuario debe tener nombre y correo electrónico.'));
    } else {
        eventEmitter.emit('userProcessed', user);
    }
}

const validUser: User = {
    name: 'Juan Pérez',
    email: 'juan.perez@example.com'
};

const invalidUser: User = {
    name: 'María García',
    email: ''
};

processUser(validUser);
processUser(invalidUser);
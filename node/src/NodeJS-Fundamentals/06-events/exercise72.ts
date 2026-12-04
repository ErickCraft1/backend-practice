// Ejercicio 72 — Evento especial error

// Objetivo: comprender cómo EventEmitter gestiona los errores mediante el evento especial "error".

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra un listener para el evento "error" utilizando on().
// 4. El listener debe recibir un objeto Error como argumento.
// 5. Muestra el mensaje del error mediante error.message.
// 6. Emite el evento "error" utilizando emit().
// 7. Envía una instancia de Error con un mensaje personalizado.
// 8. Comprueba que el listener captura el error y evita que Node.js termine inesperadamente el proceso.
// 9. Realiza el ejercicio en exercise72.ts, dentro de 06-events/.
// 10. No instales dependencias.

// Pistas:
// - Puedes crear errores utilizando new Error("mensaje").
// - El evento "error" tiene un comportamiento especial en EventEmitter.
// - Si emites "error" sin tener un listener registrado, Node.js lanza ese error.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// Listener para el evento "error"
eventEmitter.on('error', (error: Error) => {
    console.error(`Se ha producido un error: ${error.message}`);
});

// Emitir 'error'
eventEmitter.emit('error', new Error('Este es un error personalizado.'));
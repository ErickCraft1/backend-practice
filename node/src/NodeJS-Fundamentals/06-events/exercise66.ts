// Ejercicio 66 — Método once()

// Objetivo: utilizar once() para registrar un listener que se ejecute una sola vez.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra un listener para el evento "connection" utilizando once().
// 4. El listener debe mostrar un mensaje indicando que se ha establecido una conexión.
// 5. Emite el evento "connection" tres veces utilizando emit().
// 6. Comprueba cuántas veces se ejecuta el listener.
// 7. Registra otro listener para el evento "connection" utilizando on().
// 8. Emite nuevamente el evento "connection" y observa la diferencia.
// 9. Realiza el ejercicio en exercise66.ts, dentro de 06-events/.
// 10. No instales dependencias.

// Pistas:
// - on() mantiene registrado el listener hasta que se elimina.
// - once() elimina automáticamente el listener después de ejecutarlo por primera vez.
// - Ambos métodos reciben el nombre del evento y una función callback.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// Listener con once()
eventEmitter.once('connection', () => {
    console.log('Se ha establecido una conexión (once).');
});

// Emitir el evento "connection" tres veces
eventEmitter.emit('connection');
eventEmitter.emit('connection');
eventEmitter.emit('connection');

// Listener con on()
eventEmitter.on('connection', () => {
    console.log('Se ha establecido una conexión (on).');
});

// Emitir nuevamente el evento "connection"
eventEmitter.emit('connection');
eventEmitter.emit('connection');
eventEmitter.emit('connection');
// Ejercicio 69 — Método listenerCount()

// Objetivo: inspeccionar cuántos listeners están registrados para un evento.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra tres listeners para el evento "notification".
// 4. Utiliza listenerCount() para obtener la cantidad de listeners registrados.
// 5. Muestra el resultado en consola.
// 6. Elimina uno de los listeners utilizando off().
// 7. Vuelve a utilizar listenerCount() y muestra el resultado.
// 8. Elimina todos los listeners de "notification".
// 9. Consulta nuevamente la cantidad de listeners.
// 10. Realiza el ejercicio en exercise69.ts, dentro de 06-events/.
// 11. No instales dependencias.

// Pistas:
// - listenerCount() recibe el nombre del evento.
// - Devuelve un número entero.
// - No necesitas emitir el evento para consultar sus listeners.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// Listener 1
function notificationListener1() {
    console.log('Notificación 1 recibida.');
}

// Listener 2
function notificationListener2() {
    console.log('Notificación 2 recibida.');
}

// Listener 3
function notificationListener3() {
    console.log('Notificación 3 recibida.');
}

// Registrar los listeners
eventEmitter.on('notification', notificationListener1);
eventEmitter.on('notification', notificationListener2);
eventEmitter.on('notification', notificationListener3);

console.log(`Cantidad de listeners registrados para 'notification': ${eventEmitter.listenerCount('notification')}`);

// Eliminar uno de los listeners
eventEmitter.off('notification', notificationListener2);

console.log(`Cantidad de listeners registrados para 'notification' después de eliminar uno: ${eventEmitter.listenerCount('notification')}`);

// Eliminar todos los listeners
eventEmitter.removeAllListeners('notification');

console.log(`Cantidad de listeners registrados para 'notification' después de eliminar todos: ${eventEmitter.listenerCount('notification')}`);
// Ejercicio 71 — Método rawListeners()

// Objetivo: comprender la diferencia entre listeners() y rawListeners().

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Declara dos funciones: handleNotification y handleConnection.
// 4. Registra handleNotification para el evento "notification" utilizando on().
// 5. Registra handleConnection para el evento "connection" utilizando once().
// 6. Utiliza listeners() para obtener los listeners de ambos eventos.
// 7. Utiliza rawListeners() para obtener los listeners de ambos eventos.
// 8. Muestra los resultados en consola.
// 9. Compara las funciones obtenidas mediante ambos métodos.
// 10. Emite el evento "connection" una vez.
// 11. Vuelve a consultar rawListeners() para comprobar qué sucede con el listener registrado mediante once().
// 12. Realiza el ejercicio en exercise71.ts, dentro de 06-events/.
// 13. No instales dependencias.

// Pistas:
// - listeners() devuelve la función original registrada.
// - rawListeners() permite observar el wrapper utilizado por once().
// - Puedes consultar .length en los arrays devueltos.
// - No confundas la referencia de una función con su contenido.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// "notification"
function handleNotification() {
    console.log('Notificación recibida.');
}

// "connection"
function handleConnection() {
    console.log('Conexión establecida.');
}

// Registrar los listeners
eventEmitter.on('notification', handleNotification);
eventEmitter.once('connection', handleConnection);

// listeners()
const notificationListeners = eventEmitter.listeners('notification');
const connectionListeners = eventEmitter.listeners('connection');

console.log(`Listeners registrados para 'notification':`, notificationListeners);
console.log(`Listeners registrados para 'connection':`, connectionListeners);

// rawListeners()
const rawNotificationListeners = eventEmitter.rawListeners('notification');
const rawConnectionListeners = eventEmitter.rawListeners('connection');

console.log(`Raw listeners registrados para 'notification':`, rawNotificationListeners);
console.log(`Raw listeners registrados para 'connection':`, rawConnectionListeners);

// Emitir "connection"
eventEmitter.emit('connection');

const rawConnectionListenersAfterEmit = eventEmitter.rawListeners('connection');
console.log(`Raw listeners de 'connection' después de emitir:`, rawConnectionListenersAfterEmit);
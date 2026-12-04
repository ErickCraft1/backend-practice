// Ejercicio 70 — Método listeners()

// Objetivo: obtener e inspeccionar las funciones registradas en un evento.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Declara tres funciones: handleNotification1, handleNotification2 y handleNotification3.
// 4. Registra las tres funciones para el evento "notification" utilizando on().
// 5. Utiliza listeners() para obtener las funciones registradas.
// 6. Muestra el resultado en consola.
// 7. Consulta la propiedad length del array devuelto para conocer cuántos listeners hay.
// 8. Utiliza off() para eliminar handleNotification2.
// 9. Vuelve a consultar listeners() y muestra las funciones restantes.
// 10. Realiza el ejercicio en exercise70.ts, dentro de 06-events/.
// 11. No instales dependencias.

// Pistas:
// - listeners() recibe el nombre del evento.
// - Devuelve un array con las funciones registradas.
// - Puedes utilizar .length para conocer la cantidad de elementos del array.
// - No necesitas ejecutar emit() para inspeccionar los listeners.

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

// Obtener los listeners registrados
const listeners = eventEmitter.listeners('notification');
console.log(`Listeners registrados para 'notification':`, listeners);
console.log(`Cantidad de listeners registrados: ${listeners.length}`);

// Eliminar uno de los listeners
eventEmitter.off('notification', notificationListener2);

// Obtener los listeners restantes
const remainingListeners = eventEmitter.listeners('notification');
console.log(`Listeners restantes para 'notification':`, remainingListeners);
console.log(`Cantidad de listeners restantes: ${remainingListeners.length}`);
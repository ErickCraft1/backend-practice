// Ejercicio 68 — Método removeAllListeners()

// Objetivo: aprender a eliminar todos los listeners registrados para un evento.

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Registra tres listeners para el evento "notification" utilizando on().
// 4. Cada listener debe mostrar un mensaje diferente en consola.
// 5. Emite el evento "notification" una vez.
// 6. Utiliza removeAllListeners() para eliminar todos los listeners de "notification".
// 7. Emite nuevamente el evento "notification".
// 8. Comprueba que ninguno de los tres listeners se ejecuta.
// 9. Registra un listener para otro evento llamado "userCreated".
// 10. Utiliza removeAllListeners() sin argumentos y comprueba qué sucede con todos los eventos registrados.
// 11. Realiza el ejercicio en exercise68.ts, dentro de 06-events/.
// 12. No instales dependencias.

// Pistas:
// - removeAllListeners('notification') elimina los listeners de ese evento.
// - removeAllListeners() sin argumentos elimina todos los listeners del emisor.
// - Puedes emitir un evento después de eliminarlos para comprobar el resultado.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// Listener 1
eventEmitter.on('notification', () => {
    console.log('Notificación 1 recibida.');
});

// Listener 2
eventEmitter.on('notification', () => {
    console.log('Notificación 2 recibida.');
});

// Listener 3
eventEmitter.on('notification', () => {
    console.log('Notificación 3 recibida.');
});

eventEmitter.emit('notification');

// Eliminar todos los listeners de 'notification'
eventEmitter.removeAllListeners('notification');

eventEmitter.emit('notification');

// Registrar un listener para otro evento
eventEmitter.on('userCreated', () => {
    console.log('Se ha creado un nuevo usuario.');
});

// Eliminar todos los listeners de todos los eventos
eventEmitter.removeAllListeners();

eventEmitter.emit('userCreated');
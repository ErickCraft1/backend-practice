// Ejercicio 67 — Método off()

// Objetivo: aprender a eliminar manualmente un listener utilizando off().

// Requisitos:
// 1. Importa EventEmitter desde "node:events".
// 2. Crea una instancia de EventEmitter.
// 3. Declara una función llamada handleConnection que muestre un mensaje en consola.
// 4. Registra handleConnection para el evento "connection" utilizando on().
// 5. Emite el evento "connection" una vez.
// 6. Utiliza off() para eliminar handleConnection del evento "connection".
// 7. Emite nuevamente el evento "connection".
// 8. Comprueba que el listener ya no se ejecuta.
// 9. Realiza el ejercicio en exercise67.ts, dentro de 06-events/.
// 10. No instales dependencias.

// Pistas:
// - off() recibe el nombre del evento y la referencia de la función que deseas eliminar.
// - Necesitas conservar la referencia de la función callback.
// - No es lo mismo pasar una función que escribir otra función anónima con el mismo contenido.

import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

function handleConnection() {
    console.log('Se ha establecido una conexión.');
}

// Registrar el listener
eventEmitter.on('connection', handleConnection);

eventEmitter.emit('connection');

eventEmitter.off('connection', handleConnection);

eventEmitter.emit('connection');
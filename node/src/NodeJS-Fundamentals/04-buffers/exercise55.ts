// Ejercicio 55 — Diferencia entre slice() y subarray()

// Objetivo: comprender la diferencia entre crear una vista de un Buffer y trabajar con sus datos.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer a partir del texto "Node.js Backend".
// 3. Utiliza subarray() para obtener los bytes correspondientes a "Node".
// 4. Modifica el primer byte del resultado obtenido.
// 5. Muestra el Buffer original para comprobar si cambió.
// 6. Repite el procedimiento utilizando slice().
// 7. Compara ambos resultados.
// 8. Realiza el ejercicio en exercise55.ts, dentro de 04-buffers/.

// Pistas:
// - subarray() devuelve una vista que comparte memoria con el Buffer original.
// - En Node.js, Buffer.slice() también devuelve una vista, no una copia independiente.
// - Puedes utilizar toString() para observar los cambios.

import { Buffer } from 'node:buffer';

const buffer = Buffer.from("Node.js Backend");

// Usando subarray()
const subarrayBuffer = buffer.subarray(0, 4); // Obtiene "Node"
subarrayBuffer[0] = 88; // Modifica el primer byte para que represente la letra "X"
console.log(`Buffer original después de subarray(): ${buffer.toString()}`); // Muestra el Buffer original

// Usando slice()
const sliceBuffer = buffer.slice(0, 4); // Obtiene "Xode"
sliceBuffer[0] = 89; // Modifica el primer byte para que represente la letra "Y"

console.log(`Buffer original después de slice(): ${buffer.toString()}`); // Muestra el Buffer original
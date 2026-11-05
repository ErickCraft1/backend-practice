// Ejercicio 48 — Comparar Buffers con equals()

// Objetivo: comprobar si dos Buffers contienen exactamente los mismos datos.

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer llamado bufferA a partir del texto "Node.js".
// 3. Crea otro Buffer llamado bufferB a partir del texto "Node.js".
// 4. Crea un tercer Buffer llamado bufferC a partir del texto "Java".
// 5. Utiliza el método equals() para comparar bufferA con bufferB.
// 6. Compara bufferA con bufferC.
// 7. Muestra ambos resultados en consola.
// 8. Modifica un byte de bufferB y vuelve a comparar bufferA con bufferB.
// 9. Realiza el ejercicio en exercise48.ts, dentro de 04-buffers/.
// 10. No instales dependencias.

// Pistas:
// - equals() devuelve un boolean: true o false.
// - La comparación verifica el contenido binario, no la referencia de los objetos.
// - Puedes modificar un byte mediante su índice, como hiciste en el ejercicio 45.

import { Buffer } from 'node:buffer';

const bufferA = Buffer.from("Node.js");
const bufferB = Buffer.from("Node.js");
const bufferC = Buffer.from("Java");

const areEqualAB = bufferA.equals(bufferB);
console.log(`bufferA es igual a bufferB: ${areEqualAB}`);

const areEqualAC = bufferA.equals(bufferC);
console.log(`bufferA es igual a bufferC: ${areEqualAC}`);

// Modificar un byte de bufferB
bufferB[0] = 65; // Cambiar 'N' a 'A'
const areEqualAfterModification = bufferA.equals(bufferB);
console.log(`Después de modificar bufferB, bufferA es igual a bufferB: ${areEqualAfterModification}`);
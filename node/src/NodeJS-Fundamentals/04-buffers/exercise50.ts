// Ejercicio 50 — Crear un Buffer con allocUnsafe()

// Objetivo: conocer otra forma de reservar memoria para un Buffer y comprender su diferencia con alloc().

// Requisitos:
// 1. Importa Buffer desde "node".
// 2. Crea un Buffer utilizando Buffer.alloc(5).
// 3. Crea otro Buffer utilizando Buffer.allocUnsafe(5).
// 4. Muestra ambos Buffers en consola.
// 5. Asigna el valor 65 a la primera posición de cada Buffer.
// 6. Muestra nuevamente ambos Buffers.
// 7. Convierte ambos Buffers a texto mediante toString().
// 8. Realiza el ejercicio en exercise50.ts, dentro de 04-buffers/.
// 9. No instales dependencias.

// Pistas:
// - alloc() inicializa todos los bytes en cero.
// - allocUnsafe() no garantiza que los bytes iniciales sean cero.
// - No utilices los datos de allocUnsafe() antes de sobrescribirlos con valores conocidos.

import { Buffer } from 'node:buffer';

const bufferAlloc = Buffer.alloc(5);
const bufferAllocUnsafe = Buffer.allocUnsafe(5);

console.log(`Buffer con alloc(): ${bufferAlloc}`);
console.log(`Buffer con allocUnsafe(): ${bufferAllocUnsafe}`);

bufferAlloc[0] = 65;
bufferAllocUnsafe[0] = 65;

console.log(`Buffer con alloc() después de asignar 65: ${bufferAlloc}`);
console.log(`Buffer con allocUnsafe() después de asignar 65: ${bufferAllocUnsafe}`);

const txtAlloc = bufferAlloc.toString();
const txtAllocUnsafe = bufferAllocUnsafe.toString();

console.log(`Buffer con alloc() convertido a texto: ${txtAlloc}`);
console.log(`Buffer con allocUnsafe() convertido a texto: ${txtAllocUnsafe}`);
// Ejercicio 83 — Instalación y configuración inicial de Express

// Ubicación: Express/01-setup/exercise83.ts

// Objetivo:
// Crear tu primer servidor utilizando Express y TypeScript.

// Requisitos:
// 1. Instala Express y sus tipos para TypeScript.
// 2. Importa Express utilizando módulos ES.
// 3. Crea una aplicación mediante express().
// 4. Configura el servidor para escuchar en el puerto 3000.
// 5. Implementa una ruta GET / que responda Hola desde Express.
// 6. Muestra un mensaje en consola cuando el servidor comience a escuchar.

// Pistas:
// - Instala express y @types/express.
// - Utiliza pnpm add express.
// - Utiliza pnpm add -D @types/express.
// - Consulta los métodos app.get() y app.listen().
// - No necesitas utilizar node:http directamente.

import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req: Request, res: Response) => {
    res.send('Hola desde Express');
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
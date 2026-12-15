// Ejercicio 96 — Multer: File Upload

// Objetivo:
// Recibir archivos enviados desde un cliente mediante Multer.

// Requisitos:
// 1. Instala multer y sus tipos @types/multer.
// 2. Importa Multer en tu aplicación Express.
// 3. Configura Multer utilizando memoryStorage().
// 4. Implementa POST /upload.
// 5. Utiliza upload.single('image') como middleware de la ruta.
// 6. Obtén la información del archivo mediante req.file.
// 7. Devuelve mediante JSON:
//    - Nombre original del archivo.
//    - MIME type.
//    - Tamaño en bytes.
// 8. Si no se recibe ningún archivo, responde con estado 400.
// 9. Prueba desde Postman utilizando Body → form-data.

// Pistas:
// - Importa multer desde el paquete multer.
// - multer.memoryStorage() mantiene el archivo en memoria como un Buffer.
// - En Postman, la clave debe llamarse image y su tipo debe ser File.
// - No necesitas configurar manualmente Content-Type; Postman lo establece con su boundary.

import express, { type Express, type Response, type Request } from 'express';
import multer from 'multer';

const app: Express = express();
const PORT = 3000;

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post('/upload', upload.single('image'), (req: Request, res: Response) => {
    req.file ?
        res.status(200).json({
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            size: req.file.size
        })
        : res.status(400).json({ error: 'No file uploaded' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
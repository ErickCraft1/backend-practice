// Ejercicio 97 — Multer: File Validation

// Objetivo:
// Validar el tipo MIME y el tamaño de los archivos recibidos mediante Multer.

// Requisitos:
// 1. Reutiliza la configuración de Multer del ejercicio anterior.
// 2. Permite únicamente imágenes JPEG, PNG y WEBP.
// 3. Establece un límite de tamaño de 2 MB.
// 4. Implementa POST /upload utilizando upload.single('image').
// 5. Si el archivo cumple las condiciones, devuelve su nombre, MIME type y tamaño.
// 6. Si no cumple el tipo MIME o supera el tamaño permitido, recházalo.
// 7. Comprueba los casos válidos e inválidos desde Postman.

// Pistas:
// - Multer permite configurar fileFilter.
// - Puedes utilizar limits.fileSize.
// - file.mimetype contiene el MIME type declarado en la petición.
// - Investiga cómo se utiliza cb() dentro de fileFilter.
// - Recuerda que validar el MIME type declarado no garantiza que el contenido real del archivo corresponda a ese formato.


import express, { type Express, type Response, type Request, type NextFunction } from 'express';
import multer from 'multer';

const app: Express = express();
const PORT = 3000;

// Configuración de Multer con validación de tipo MIME y tamaño
const storage = multer.memoryStorage();
const limits = {
    fileSize: 2 * 1024 * 1024 // 2 MB
};
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const acceptedMimeTypes: string[] = ['image/jpeg', 'image/png', 'image/webp'];

    if (acceptedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only JPEG, PNG, and WEBP are allowed.'));
    }
}


const upload = multer({
    storage,
    fileFilter,
    limits
})

app.post('/upload', upload.single('image'), (req: Request, res: Response) => {
    req.file ?
        res.status(201).json({
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            size: req.file.size
        })
        :
        // 400 Bad Request
        res.status(400).json({ error: 'No file uploaded or invalid file type/size' });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            // 413 Payload Too Large
            return res.status(413).json({ error: 'File size exceeds the limit of 2 MB' });
        }
    }
    if (err.message === 'Invalid file type. Only JPEG, PNG, and WEBP are allowed.') {
        // 415 Unsupported Media Type
        return res.status(415).json({ error: err.message });
    }
    // 500 Internal Server Error
    return res.status(500).json({ error: 'An unexpected error occurred' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
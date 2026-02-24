import express, { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

const app = express();
const PORT = 4000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('hola bdd');
});

// Ruta para obtener todos los usuarios con sus posts
app.get('/users', async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                posts: true,
            },
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener usuarios' });
    }
});

// Ruta para obtener todos los posts con información del autor
app.get('/posts', async (req: Request, res: Response) => {
    try {
        const posts = await prisma.post.findMany({
            include: {
                author: true,
            },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener posts' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

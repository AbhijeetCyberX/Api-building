import express from 'express';
import dotenv from 'dotenv';
import booksRouter from './routes/books.js';
import { connectingtodatabase } from './db.js';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Community Library API. Try /api/books');
});

app.use('/api/books', booksRouter);

async function startServer() {
    try {
        await connectingtodatabase(process.env.MONGODB_URI);

        app.listen(PORT, () => {
            console.log(`server is running on http://localhost:${PORT}`);
        });

    } catch (err) {
        console.error('Database connection failed:', err.message);
        process.exit(1);
    }
}

startServer();
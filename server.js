import express from 'express';
import booksRouter from './routes/books.js';
const app = express();
app.use(express.json());

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Community Library API. Try /api/books');
});

app.use('/api/books', booksRouter);

app.listen(PORT, (err) => {
    if (err)
        throw err;
    console.log(`server is running on http://localhost:${PORT}`);
});
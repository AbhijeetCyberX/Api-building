import express from 'express';
import booksRouter from './routes/books.js';
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Community Library API. Try /api/book');
});

app.use('/api/books', booksRouter);

app.listen(PORT, (err) => {
    if (err)
        throw err;
    console.log(`server is running on http://localhost:${PORT}`);
});
import { Router } from "express";
import { books } from "../data/book.js";

const router = Router();

router.get('/', (req, res) => {
    let result = books;
    if (req.query.genre) {
        result = result.filter((book) => book.genre === req.query.genre);
    }

    if (req.query.onLoan !== undefined) {
        const onLoan = req.query.onLoan === 'true';
        result = result.filter((book) => book.onLoan === onLoan);
    }
    res.json(result);
});

router.get('/:id', (req, res) => {
    const book = books.find((book) => book.id === req.params.id);
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
});

export default router;
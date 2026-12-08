import { Router } from "express";
import Book from "../models/Book.js";

const router = Router();

router.get("/", async(req, res) => {
    try {
        const filter = {};

        if (req.query.genre) {
            filter.genre = req.query.genre;
        }

        if (req.query.onLoan !== undefined) {
            filter.onLoan = req.query.onLoan === "true";
        }

        const books = await Book.find(filter);
        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async(req, res) => {
    try {
        const book = await Book.findOne({ id: req.params.id });

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async(req, res) => {
    try {
        const { title, author, genre, year } = req.body;

        if (!title || !author || !genre || year === undefined) {
            return res.status(400).json({
                message: "Missing or invalid required fields"
            });
        }

        const existingBooks = await Book.find({}, { id: 1 });

        const maxId = existingBooks.reduce((max, book) => {
            const numericId = Number(book.id);
            return Number.isFinite(numericId) ?
                Math.max(max, numericId) :
                max;
        }, 0);

        const newBook = await Book.create({
            id: String(maxId + 1),
            title,
            author,
            genre,
            year,
            onLoan: false
        });

        res.status(201)
            .location(`/api/books/${newBook.id}`)
            .json(newBook);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", async(req, res) => {
    try {
        const allowedFields = [
            "title",
            "author",
            "genre",
            "year",
            "onLoan"
        ];

        const changes = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                changes[field] = req.body[field];
            }
        }

        const book = await Book.findOneAndUpdate({ id: req.params.id }, { $set: changes }, { new: true, runValidators: true });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json(book);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async(req, res) => {
    try {
        const book = await Book.findOneAndDelete({
            id: req.params.id
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(204).send();

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
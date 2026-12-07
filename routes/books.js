import { Router } from "express";
import { books } from "../data/book.js";

const router = Router();

const FIELDS = ["title", "author", "genre", "year", "onLoan"];

const maxId = books.reduce((max, book) => {
    const numericId = Number(book.id);
    return Number.isFinite(numericId) ? Math.max(max, numericId) : max;
}, 0);
let nextId = maxId + 1;

router.get("/", (req, res) => {
    let result = books;

    if (req.query.genre) {
        result = result.filter((book) => book.genre === req.query.genre);
    }

    if (req.query.onLoan !== undefined) {
        const onLoan = req.query.onLoan === "true";
        result = result.filter((book) => book.onLoan === onLoan);
    }

    res.json(result);
});

router.get("/:id", (req, res) => {
    const book = books.find((item) => String(item.id) === String(req.params.id));
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
});

router.post("/", (req, res) => {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const { title, author, genre, year } = body;

    if (
        typeof title !== "string" ||
        title.trim() === "" ||
        typeof author !== "string" ||
        author.trim() === "" ||
        typeof genre !== "string" ||
        genre.trim() === "" ||
        year === undefined ||
        year === null ||
        String(year).trim() === ""
    ) {
        return res.status(400).json({ message: "Missing or invalid required fields" });
    }

    const parsedYear = Number(year);
    if (!Number.isFinite(parsedYear)) {
        return res.status(400).json({ message: "year must be a valid number" });
    }

    const newBook = {
        id: String(nextId),
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim(),
        year: parsedYear,
        onLoan: false,
    };

    books.push(newBook);
    nextId += 1;

    res.status(201).location(`/api/books/${newBook.id}`).json(newBook);
});

router.patch("/:id", (req, res) => {
    const book = books.find((item) => String(item.id) === String(req.params.id));
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const changes = req.body && typeof req.body === "object" ? req.body : {};

    if (
        ("title" in changes && (typeof changes.title !== "string" || changes.title.trim() === "")) ||
        ("author" in changes && (typeof changes.author !== "string" || changes.author.trim() === ""))
    ) {
        return res.status(400).json({ message: "Title and author cannot be empty" });
    }

    if ("genre" in changes && (typeof changes.genre !== "string" || changes.genre.trim() === "")) {
        return res.status(400).json({ message: "Genre cannot be empty" });
    }

    if ("year" in changes) {
        const parsedYear = Number(changes.year);
        if (
            changes.year === undefined ||
            changes.year === null ||
            String(changes.year).trim() === "" ||
            !Number.isFinite(parsedYear)
        ) {
            return res.status(400).json({ message: "year must be a valid number" });
        }
    }

    if ("onLoan" in changes && typeof changes.onLoan !== "boolean") {
        return res.status(400).json({ message: "onLoan must be a boolean" });
    }

    for (const field of FIELDS) {
        if (Object.prototype.hasOwnProperty.call(changes, field) && changes[field] !== undefined) {
            if (field === "year") {
                book.year = Number(changes.year);
            } else if (typeof changes[field] === "string") {
                book[field] = changes[field].trim();
            } else {
                book[field] = changes[field];
            }
        }
    }

    res.json(book);
});

router.delete("/:id", (req, res) => {
    const index = books.findIndex((item) => String(item.id) === String(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }
    books.splice(index, 1);
    res.status(204).send();
});

export default router;
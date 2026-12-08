import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectingtodatabase } from './db.js';
import Book from './models/Book.js';
import { books } from './data/book.js';

dotenv.config();

try {
    await connectingtodatabase(process.env.MONGODB_URI);

    await Book.deleteMany({});

    const created = await Book.insertMany(books);

    console.log(`Seeded ${created.length} books into the database`);

} catch (error) {
    console.error('Seeding failed:', error.message);
} finally {
    await mongoose.disconnect();
}
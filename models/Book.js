import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    id: {
        type: String,
        unique: true,
    },
    title: {
        type: String,
        required: [true, 'title is required'],
        trim: true,
        maxlength: 120,
    },
    author: {
        type: String,
        required: [true, 'Author is required'],
        trim: true,
    },
    year: {
        type: Number,
        min: 1450,
        max: 2100,
    },
    genre: {
        type: String,
        enum: ['fiction', 'non-fiction', 'poetry', 'children'],
        default: 'fiction',
    },
    onLoan: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

export default mongoose.model('Book', bookSchema);
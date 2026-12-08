import mongoose from 'mongoose';

export async function connectingToDatabase(uri) {
    if (!uri) {
        throw new Error('MONGODB_URI environment variable is not defined');
    }

    await mongoose.connect(uri);

    console.log(`Connected to MongoDB, database name: ${mongoose.connection.name}`);
}

export { connectingToDatabase as connectingtodatabase };
import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI;
async function dbConnect() {
    if (!MONGODB_URI) {
        throw ("MONGODB_URI environment variable is not set");
    }
    try {
        await mongoose.connect(MONGODB_URI);
    } catch (e) {
        console.error("MongoDB connection error:", e);
        throw e;
    }
}

export default dbConnect;
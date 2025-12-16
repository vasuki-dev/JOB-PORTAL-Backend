import mongoose from "mongoose";
const mongodbURL = process.env.MongoDBURL || 'mongodb://localhost:27017/jobportal';

const connectDB = async () => {
    try {
        await mongoose.connect(mongodbURL);
        console.log('MongoDB connected successfully!');
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        })
    } catch (error) {
        console.log(error, '----------> error');
        // Exit process with failure
        process.exit(1);
    }
}

export default connectDB;
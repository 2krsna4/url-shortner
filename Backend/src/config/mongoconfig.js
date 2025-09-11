import mongo from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const MONGO_URL=process.env.MONGO_URL;
console.log('MONGO_URL:', MONGO_URL);
const connectToMongo = async () => {
  try {
    await mongo.connect(MONGO_URL);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export default connectToMongo;

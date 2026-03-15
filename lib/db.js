import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/notestakingapp';

let isConnected = false;

async function dbConnect(){
    
    if(isConnected){
        console.log('mongodb is already connected')
        return;
    }

    try {
        
        const db = await mongoose.connect(MONGO_URI)
        isConnected = db.connections[0].readyState  === 1
        console.log('Connected to mongodb successfully', db)
    } catch (error) {
        
        console.error('Error connecting to mongoose' , error)
        throw error;
    }
}

export default dbConnect;
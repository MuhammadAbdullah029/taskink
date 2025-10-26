import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGODB_URI as string )
        console.log('DB Connected Sucecssfully');
        
    } catch (error) {
        console.error('Error in connectDB: ', error);
        process.exit(1);
    }
}

export default connectDB;
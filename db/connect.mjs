import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config();

const cstr = process.env.mongoURI

async function connectDB(){
    try {
        await mongoose.connect(cstr)
        console.log("Mongo DB connected");
        
    } catch (err) {
        console.error(err.message)
    }
}

export default connectDB

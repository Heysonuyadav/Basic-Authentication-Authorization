import mongoose  from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb connected sucessfully");
    }
    catch(error){
        console.log("MongoDb connection failed");
    }

}

export default connectDB;
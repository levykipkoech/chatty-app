import mongoose from "mongoose";

export const connectDB= async()=>{
    try{
      const connecting =  await mongoose.connect(process.env.MONGODB_URI)
      console.log(`Mongodb connected ${connecting.connection.host}`)
    }catch(error){
     console.log("Mongodb connection error:", error)
    }
}

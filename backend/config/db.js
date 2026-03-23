import mongoose from "mongoose";
import dns from 'dns'

dns.setServers(['8.8.8.8', '8.8.4.4']);

export const connectDB=async () => {
    await mongoose.connect('mongodb+srv://arijitkar:712617@cluster0.g2t2zep.mongodb.net/food-del').then(()=>console.log("BD conected")).catch((err)=>console.log(err))  
}
import mongoose from "mongoose";

export const connectBD = async () => {
    await mongoose.connect('mongodb+srv://Allied:882005@cluster0.y5ipn5e.mongodb.net/motor-del').then(()=>console.log("BD Connected"));
}
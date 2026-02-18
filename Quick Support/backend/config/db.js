import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://rohitpatil:rohitPatil1234567@cluster0.iwkxa.mongodb.net/foods-deals').then(()=>console.log("DB Connected"));
}
import mongoose from "mongoose";

const motoSchema = new mongoose.Schema({
    name: {type:String,req:true},
    description: {type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    category:{type:String,required:true}
})

const motoModel = mongoose.models.moto || mongoose.model("moto",motoSchema);

export default motoModel;
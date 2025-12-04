import motoModel from "../models/motoModel.js";
import fs from 'fs'


// add moto item
const addMoto = async (req,res) => {

    let image_filename = `${req.file.filename}`;

    const moto = new motoModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:image_filename
    })
    try {
        await moto.save();
        res.json({success:true,message:"Moto Added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
         
    }
}
// all moto list
const listMoto = async (req,res) => {
    try {
        const motos = await motoModel.find({});
        res.json({success:true,data:motos})
    } catch (error) {
        console.log(error); 
        res.json({success:false,message:"Error"})
        
    }
}
// remove moto item
const removeMoto = async (req,res) => {
    try {
        const moto = await motoModel.findById(req.body.id)
        fs.unlink(`uploads/${moto.image}`,()=>{})

        await motoModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Moto Removed"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
        
    }
}


export {addMoto,listMoto,removeMoto}
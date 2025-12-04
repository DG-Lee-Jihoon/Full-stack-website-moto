import express from "express";
import { addMoto,listMoto,removeMoto } from "../controllers/motoController.js";
import multer from "multer";

const motoRouter = express.Router();

//Image Storage Engine

const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage:storage})

motoRouter.post("/add",upload.single("image"),addMoto)
motoRouter.get("/list",listMoto)
motoRouter.post("/remove",removeMoto);


export default motoRouter; 
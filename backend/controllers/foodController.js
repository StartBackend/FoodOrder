import { deserialize } from "v8";
import foodModel from "../models/foodModel.js";
import fs from'fs';

//add food item 
//  problem is making upload foood
const addFood=async(req,res)=>{
      if (!req.file) {
            return res.status(400).json({ success: false, message: "Image not uploaded" });
        }

        let image_filename = req.file.filename;
    const food=new foodModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        catergory:req.body.category,
        image:image_filename    
        
    })
    try {
        await food.save();
        res.json({sucess:true,message:"food added"})
    } catch (error) {
        console.log(error)
        res.json({suces:false,message:"Error"})
        
    }
}
const listFood=async(req,res)=>{
 try {
    const foods= await foodModel.find({});
    res.json({sucess:true,data:foods})
 } catch (error) {
    console.log(error);
    res.json({sucess:false,message:error})
    
 }
}
//remove foods item
const removeFood=async(req,res)=>{
    try{
        const food=await foodModel.findById(req.body.id)
        fs.unlink('uploads/${food.image}',()=>{})
        await foodModel.findByIdAndDelete(req.body.id)
        res.json({sucess:true,message:"Food Removed "})
    }catch(error){
     res.json({sucess:false,message:"Error"})
    }

}


export{addFood,listFood,removeFood}
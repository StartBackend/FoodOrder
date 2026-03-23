import userModel from "../models/userModel.js";
import jwt from'jsonwebtoken'
import bcrypt from"bcrypt"
import validator from "validator"
//login user
const loginUser=async(req,res)=>{
    try {
        const {name,email}=req.body
    const user=await userModel.findOne({email})
    if (!user){
        return res.json({sucess:false,message:"User is not exist"})

    }
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.json({sucess:false ,message:"Invalid credentials"})
    }
    const token =createToken(user._id)
    res.json({sucess:true,token})

        
    } catch (error) {
        console.log(error)
        res.json({sucess:false,message:"Error"})

    }
    

}
const createToken=(id)=>{
    return  jwt.sign({id},process.env.JWT_SECRET)
}
//register user
const registerUser=async(req,res)=>{
    const {name,password,email}=req.body;
    try {
        //checking user 
        const exists=await userModel.findOne({email})
        if (exists){
            return res.json({sucess:false,message:"User already exist"})
        }
        //validating email format
        if(!validator.isEmail(email)){
        return res.json({sucess:false,message:"please enter a valid email"})
        }
        if(password.length<8){
            return res.json({sucess:false,message:"please enter a strong password "})
        }
        //hashing user password 
        const salt=await bcrypt.genSalt(10)
        const hashedPasword =await bcrypt.hash(password,salt)
        const newUser=new userModel({
            name:name,
            email:email,
            password:hashedPasword
        })
        const user=await newUser.save()
        const token=createToken(user._id)
        res.token({sucess:true,token})


    } catch (error) {
        console.log(error)
        res.json({sucess:false,message:"Error"})
        
    }

}

export{loginUser,registerUser}
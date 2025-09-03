//imp--for writing the logic of the routes dxefined in routes/auth.js
const bcrypt=require("bcrypt");
const User=require("../models/User");
const token=require("jsonwebtoken");
const { v4:uuidv4}=require("uuid");


const signup=async(req,res)=>{
    //logic of the signup

    try{
       const{name,username,email,password}=req.body; 
       const existingUser=await User.findOne({email});
       //if user is found
       if(existingUser){
        return res.status(409).json({message:"User Already Exists",success:false})
       }
       //before saving encrypt the password
       const hashedPassword=await bcrypt.hash(password,10);

       //Built a document to insert into collections
       const newUser=new User({name,username,email,password:hashedPassword});

       
       await newUser.save();
       res.status(201).json({message:"Registered Successfully",success:true});
    }catch(err){
        res.status(500).json({
            message:"Internal Server Error",
            success: false
        })
     }
    
}
const login=async(req,res)=>{
    //logic of the login
    try{
        const{email,password}=req.body; //details coming from client side
       const existingUser=await User.findOne({email});//details coming from database
       //if user is not found registered then 
       if(!existingUser){
        return res.status(403).json({message:"Authentication Failed ! User not registered",success:false})
       }
       const  isPasswordEqual=await bcrypt.compare(password,existingUser.password);
       if(!isPasswordEqual){
         return res.status(403).json({message:"Wrong Password!",success:false})
       }

       //Now verification of existing user  done 
       //So generate Token
       //also add secret key to .env
       const jwt=token.sign(
        {email:existingUser.email,_id:existingUser._id},
        process.env.JWT_SECRET_KEY,
        {expiresIn:"1m"}
       );

       const refreshToken=token.sign(
        {email:existingUser.email,_id:existingUser._id},
        process.env.JWT_REFRESH_KEY,
        {expiresIn:"5m"},
        );
        
       res.header("Access-Control-Allow-Credentials", "true");
       res.cookie("refreshToken",refreshToken,{httpOnly:true,sameSite:'strict',secure:false});
       res.cookie("accessToken",jwt,{httpOnly:true,sameSite:'strict',secure:false});
       res.status(200).json({message:"Login Successful",success:true,user:{
        email: existingUser?.email,
        userId: existingUser?._id
       }});

    }catch(err){
        console.log(err);
         res.status(500).json({
            message:"Internal Server Error",
            success: false
        } )
    }
}



module.exports={
    signup,login
}
//imp
const mongoose=require("mongoose");

//Schema is defined 
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true,
       
    }

});


//Model is created

const User=mongoose.model("User",userSchema);

module.exports=User;//model exported

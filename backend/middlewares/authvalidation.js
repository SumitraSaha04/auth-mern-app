const joi=require("joi");//helps to manage and validate data from client

//imp
//validation rules using joi for signup
const signupValidation=(req,res,next)=>{
    const schema=joi.object({
        name:joi.string().min(4).max(100).required(),
        username:joi.string().min(5).max(50).required(),
        email:joi.string().min(10).max(40).required(),
        password:joi.string().min(5).max(20).required()
    });
    const{error}=schema.validate(req.body);//get error in destructuring format
    if(error){
        return res.status(400).json({message:"Bad Request",error});//stops the execution
    }
    next();//move to the next middleware 
      
}

//validation rules using joi for login
const loginValidation=(req,res,next)=>{
    const schema=joi.object({
        email:joi.string().min(10).max(40).required(),
        password:joi.string().min(5).max(20).required()
    });
    const {err}=schema.validate(req.body);
    if(err){
        return res.status(400).json({message:"Bad Request",err})
    }
    next();

}

module.exports={
    signupValidation,loginValidation
}

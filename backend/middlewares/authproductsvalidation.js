const jwt=require('jsonwebtoken');
//middleware
const ensureAuthentication=(req,res,next)=>{
    const auth=req.headers['authorization'];//get the token string
    const refreshToken=req.cookies['refreshToken']
    
    if(!auth && !refreshToken){
        return res.status(401).json({message:'Unauthorized ,JWT token is required'});
    }
    try{
        const decoded=jwt.verify(auth,process.env.JWT_SECRET_KEY);
        req.user=decoded;//now stored in user  the decoded payload 
        next();
    }catch(err){
        if(!refreshToken){
            return res.status(403).json({message:"Unauthorized,JWT token is wrong or expired"})

    }
  }

    try{
        const decoded=jwt.verify(refreshToken,JWT_SECRET_KEY);
      

    }catch(err){
            console.log(err);
    }

        

}

module.exports=ensureAuthentication;
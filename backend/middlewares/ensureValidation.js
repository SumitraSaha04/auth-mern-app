import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const secret_key = process.env.JWT_SECRET_KEY;
console.log("------SECRET KEY-----", secret_key);

export const validAuthentication = async (req, res, next) => {
  console.log("------header", req.cookies);
  const token = req.cookies["accessToken"]; //got the token
  const refreshToken = req.cookies["refreshToken"];
  console.log("-------Token from validAuthentication-----", token);
  console.log("--------RefreshToken from validAuthenticate--", refreshToken);

  if (!token && !refreshToken) {
    return res.status(401).json({ message: "Access Denied" });
  }

  try {
    const decodedToken = jwt.verify(token, secret_key);
    console.log("decodedToken",decodedToken) //got the payload
    req.user = decodedToken; //WILL GET A PAYLOAD
    console.log("--------req.user-----", req.user);
    // res.status(200).json({message:"Successful Validation",success:true});
    next();
  } catch (err) {
    console.log("---------Error in validAuthentication---", err.message);
    if (!refreshToken){
      console.log("Refresh token not exist")
      return res
        .status(403)
        .json({ message: "Forbidden", success: false, Error: err.message });
    }
    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_KEY);//GOT THE OBJECT so used decoded.user for PAYLOAD
      console.log("DECODED PAYLOAD FROM REFRESH TOKEN -----",decoded);
      const newaccessToken = jwt.sign(
        { user: decoded },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: "1m",
        }
      );
     
      const newrefreshToken=jwt.sign({user:decoded},
        process.env.JWT_REFRESH_KEY,
        {expiresIn:"5m"},
        
       );
      res.cookie("refreshToken",newrefreshToken,{httpOnly:true,sameSite:'strict',secure:false});
      res.cookie("accessToken",newaccessToken,{httpOnly:true,sameSite:'strict',secure:false});
      req.user = decoded;//added the payload to the req.user object 
  //     --------------req.user {
  // email: 'Annanya@gmail.com',
  // _id: '68b7dd58ade6dc0d15a1ffb2',
  // iat: 1756880232,
  // exp: 1756880292
// }
      console.log("----req.user---", req.user);

      next();
    } catch (error) {
      console.log("Refresh====",error)
      return res.status(400).json("Invalid Token ");
    }
  }
};

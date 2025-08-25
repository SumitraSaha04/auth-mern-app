import {Link,useNavigate} from "react-router-dom"
import {ToastContainer} from "react-toastify";
import { useState } from "react";
import { handleError, handleSuccess } from "../../utils";
import "./signup.css";


function Signup(){
const[signupInfo,setSignupInfo]=useState({
    name:"",
    username:"",
    email:'',
    password:""

})
const navigate=useNavigate();

const handleChange=(e)=>{
   
    const {name,value}=e.target;//takes value from name and value of input in destructuring format
    console.log(name,value);//o/p-->email  sahaankita711204 when written in that particular email input
    const copySignupInfo={...signupInfo};//copy all the info of state variable
    copySignupInfo[name]=value;//set email:sahaankita711201@gmail.com in set LoginInfo
    setSignupInfo(copySignupInfo);
}
console.log('signupInfo ->',setSignupInfo);//go and see the console of browser for this

const handleSignup=async(e)=>{
    e.preventDefault();
    const{name,username,email,password}=signupInfo;
    console.log(signupInfo);
    if(!name || !email || !password||  !username){ 
        //return error--Client side validation from utils.js
        return handleError("All the input fields must be filled")
    }
    //if userinfo is valid then--call the server to store the details
    try{
        const url="http://localhost:8080/auth/signup";
        const response=await fetch(url,{
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(signupInfo)//coverted into js obj to pass to backend
            
        })
        const result=await response.json();//server converted this into  res.json({ success: true, message: "Signup successful" });
        console.log(result);

        const{success,message,error}=result;
        if(success){//success is boolean 
           handleSuccess(message);
            setTimeout(()=>{
                  navigate("/login");
            },1000)
        }else if(error){
            //display error
            const details=error?.details[0].message;
            handleError(details);

        }else if(!success){
            handleError(message);
        }
        
        
    }catch(err){
        handleError(err);

    }
}



    return(
        <>
        <div className="signup-wrapper">
            <div className="signup-container"> 
                
        <h1>Signup</h1>

        <form onSubmit={handleSignup}> 
             <div>
                <label htmlFor="name">Name</label>
                <input 
                 autoFocus type="text" placeholder="Enter Your Name..." name="name"
                 onChange={handleChange}
                 value={signupInfo.name}
                 />
                
                </div>
            <div>
                <label htmlFor="username" >UserName</label>
                <input autoFocus type="username" placeholder="Create Username..." name="username"
                onChange={handleChange}
                value={signupInfo.username}
                />
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input autoFocus type="email" placeholder="Enter Your Email..." name="email"
                onChange={handleChange}
                 value={signupInfo.email}/>
               

            </div>
            <div>
                <label htmlFor="password">Password</label>
                 <input autoFocus type="password" placeholder="Create a Password..." name="password"
                 onChange={handleChange}
                 value={signupInfo.password}/> 
                 

            </div>
            <button type="submit">Signup</button>
            <span>Already have an Account?
                <Link to="/login">Login</Link>
            </span>
        </form>
        <ToastContainer/>

    </div>

 </div>
        
  </>
    
    )
}

export default Signup;
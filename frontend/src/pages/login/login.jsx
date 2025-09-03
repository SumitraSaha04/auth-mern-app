import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import { handleError, handleSuccess } from "../../utils";
import "./login.css";

const Login = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  // const getInfo =  () => {
  //   const loggeduser =localStorage.getItem("user");
  //   console.log("-----LoggedUSer-----", loggeduser);
  //   return loggeduser;
  // };
  // console.log("authLog---getUserInfo", getInfo());

  useEffect(() => {
    const loggeduser = localStorage.getItem("user");
    if (loggeduser?.email) {
      navigate("/home");
    }else{
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target; //takes value from name and value of input in destructuring format
    console.log(name, value); //o/p-->email  sahaankita711204 when written in that particular email input
    const copyLoginInfo = { ...loginInfo }; //copy all the info of state variable--spread operator
    copyLoginInfo[name] = value; //set email:sahaankita711201@gmail.com in set LoginInfo
    setLoginInfo(copyLoginInfo); //will get update each time input is filled
  };
  console.log("loginInfo ->", setLoginInfo); //go and see the console of browser for this

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;
    if (!email || !password) {
      //return error--Client side validation from utils.js
      return handleError("All the input fields must be filled");
    }

    //if userinfo is valid then--call the server to store the details
    try {
      const url = "http://localhost:8080/auth/login";
      const response = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "content-Type": "application/json",
        },
        
        body: JSON.stringify(loginInfo), //coverted into js obj to pass to backend
      });
      const result = await response.json(); // converted this into  res.json({ success: true, message: "Signup successful" }); to send it to clent
      console.log(result);

      const { success, message, user, error } = result;
      if (success) {
        //success is boolean
        handleSuccess(message);
        
        localStorage.setItem("user", JSON.stringify(user));
        setTimeout(()=>{ 
           navigate("/home");
        },1000)
         
       
      } else if (error) {
        //display error
        const details = error?.details[0].message;
        handleError(details);
      } else if (!success) {
        handleError(message);
      }
    } catch (err) {
      console.log("-----Error in err--Login.jsx",err);
      handleError(err);
    }
  };

  return (
    <>
      <div className="login-wrapper">
        <div className="login-container">
          <h1>Login</h1>

          <form onSubmit={handleLogin}>
            <div>
              <label htmlFor="email">Email</label>
              <input
                autoFocus
                type="email"
                placeholder="Enter Your Email..."
                name="email"
                onChange={handleChange}
                value={loginInfo.email}
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                autoFocus
                type="password"
                placeholder="Create a Password..."
                name="password"
                onChange={handleChange}
                value={loginInfo.password}
              />
            </div>
            <button type="submit">Login</button>
            <span>
              Don't have an Account?
              <Link to="/signup">Signup Now</Link>
            </span>
          </form>
          <ToastContainer />
        </div>
      </div>
    </>
  );
};
export default Login;

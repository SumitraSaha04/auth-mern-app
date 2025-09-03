import { Routes,Route } from "react-router-dom"
import { Navigate } from "react-router-dom";
import Login from "./pages/login/login"
import Signup from "./pages/signup/signup"
import Home from "./components/home/home";
import TodoAppDetails from "./components/todoAppLogic/todoAppDetails";
import CalculatorDetails from "./components/calculatorlogic/calculatorDetails"
import {getUserInfo}   from "./userInfo";
import { useEffect,useState } from "react";


function App() {
  console.log(("getUserInfo()?.email",getUserInfo()?.email));

  // const [isLoggedIn,setisLoggedIn]=useState(false);
  // useEffect(()=>{
  //   const user=localStorage.getItem("user");
  //   if(user){
  //     setisLoggedIn(true);
  //   }
  // })
  //   <Route path="/" element={isLoggedIn ? <Navigate to="/home"/>:<Navigate to="/login"/>}/>

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Navigate to="/login"/>}/>
          <Route path="/login" element={<Login/>}/> 
          <Route path="/signup" element={<Signup/>}/>
         { getUserInfo()?.email &&<Route path="/home" element={ <Home/>}/> }
         <Route path="/todoappdetails" element={<TodoAppDetails/>}/>
         <Route path="/calculatorDetails" element={<CalculatorDetails/>}/>


        </Routes>
      
        </div>
    </>
  );
}

export default App

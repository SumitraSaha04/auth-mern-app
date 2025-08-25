import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../../utils";
import { ToastContainer } from "react-toastify";
import Navbar from "../navbar/navbar";
import ToDoApp from "../todoapp/toDoApp";
import Calculator from "../calculator/calculator";
import SimonSaysGame from "../mindgame/mindGame";
// import "./home.css";
import homeMenuData from "../../staticData/homeMenuData";
import MenuCard from '../menuCard/MenuCard'

function Home() {
  const navigate = useNavigate();
  const [loggeduser, setLoggedUser] = useState("");
  useEffect(() => {
    setLoggedUser(localStorage.getItem("loggeduser")); //brings the name from localStorage
  }, []);

  const handleLogout = (e) => {
    //remove the user from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("loggeduser");
    handleSuccess("Logout Successful"); //add toast to make it appear
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <div className="parent-task"  >
        {homeMenuData.map((item, index) =>
        // <div>{item.name}</div>
         <MenuCard
            className="menuCard"
            icon={item.icon}
            title={item.name}
            caption={item.caption}
            buttonLabel={item.buttonLabel}
            onClick={() => {}}
          />
        )}
        {/* <ToDoApp /> */}
        {/* <Calculator /> */}
        {/* <SimonSaysGame /> */}
      </div>

      <ToastContainer />
    </>
  );
}
export default Home;

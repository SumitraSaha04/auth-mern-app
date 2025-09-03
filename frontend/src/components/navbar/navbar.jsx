  import { FaGlobeAmericas } from 'react-icons/fa';
  import {Link,useNavigate} from "react-router-dom";
  import "./navbar.css"
import { handleSuccess } from '../../utils';


function Navbar(){
    const navigate=useNavigate();

    const handleLogout=async()=>{
        const url="http://localhost:8080/logout";
        await fetch(url,{
            method:"POST",
            credentials:"include",
        })
         
    
    localStorage.removeItem('user');
    
    setTimeout(()=>{
         navigate('/login');
    },500);
    }


    return(
        <>
        <div className="navbar-wrapper">
            <div className="nav-left">
                 <FaGlobeAmericas size={40} color="blue" />
            </div>
                <div className="nav-mid">
                    <h1>Welcome To Miniverse</h1>
                    <span>A small universe of Apps</span>
                </div>
            <div className='nav-right'>
                <Link to="/Logout" className='logout-link' onClick={handleLogout}>Logout</Link>

             </div>

        </div>
        </>
    );

}
export default Navbar;
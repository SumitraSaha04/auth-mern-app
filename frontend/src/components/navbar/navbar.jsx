  import { FaGlobeAmericas } from 'react-icons/fa';
  import {Link,useNavigate} from "react-router-dom";
  import "./navbar.css"


function Navbar(){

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
                <Link to="/Logout" className='logout-link'>Logout</Link>

             </div>

        </div>
        </>
    );

}
export default Navbar;
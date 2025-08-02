import React from "react";
import {Link} from "react-router-dom";
import "./Navbar.css"

function Navbar(){
    return(
        <div className="nav">
            <nav>
            <ul className="ul">
                <li className="logo-li li">
                <img src="https://img.icons8.com/?size=160&id=LemwKQUXG8Lm&format=png" alt="Healthy Habits Logo" className="logo" />                </li>
                <li className="li">
                    <Link to="/Home" style={{color:"black"}}>HOME</Link>
                </li>
                <li className="li">
                    <Link to="/About" style={{color:"black"}}>BUILD HABITS</Link>
                </li>
               
                <li className="li">
                    <Link to="/Signin" style={{color:"black"}}>LOGIN</Link>
                </li>
                <li className="li">
                    <Link to="/SignUp" style={{color:"black"}}>REGISTER</Link>
                </li>
                <li className="li">
                    <Link to="/Table" style={{color:"black"}}>CRUD</Link>
                </li>
            </ul>
            </nav>
        </div>
    )}
export default Navbar;                
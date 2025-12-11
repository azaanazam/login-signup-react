
import react, { useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const Header = () => {
    const [open, setOpen] = useState(false);

    return(
        <>
        <div>
            <div className="header">
               
                <div className="logo">
                    <h1>AAQ</h1>
                </div>

                
                <div className={open ? "Links active" : "Links"}>
                    <Link to="/"></Link>
                    <Link to="/home">Home</Link>
                    <Link to="/about">about</Link>
                    <Link to="/contact">contact</Link>
                </div>

                <FaBars 
                    size={40} 
                    color="white" 
                    className="menuIcon"
                    onClick={() => setOpen(!open)} 
                />

            </div>
        </div>
        </>
    )
}

export default Header;

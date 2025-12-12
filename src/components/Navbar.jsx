import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar (){
    return (
    <nav className="navbar">
        <Link to='/'>Home</Link>
        <Link to='/games'>Selection Page</Link>
        <Link to='/rules'>Rule Page</Link>
        <Link to='/scores'>Score Page</Link>
    </nav>

    );
}

export default Navbar;
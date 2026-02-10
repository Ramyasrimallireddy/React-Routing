import { Link } from "react-router-dom";
function Navbar(){
    return(
        <>
            <nav className="nav">
                <Link to="/Home" className="nav-item">Home</Link>
                <Link to="/About" className="nav-item">About</Link>
                <Link to="/Contact" className="nav-item">Contact</Link>
            </nav>
            
        </>
    )
}
export default Navbar;
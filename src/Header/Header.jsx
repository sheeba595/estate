import "./Header.css";
import {Link} from "react-router-dom";

const Header=()=>{
   return (
    <>
     <header>
        <Link to="/">
        <img src="logo.png" alt="logo" className="home-logo"/>
  </Link>
    <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/properties">Properties</Link>
    <Link to="/buy">Buy</Link>
    <Link to="/rent">Rent</Link>
    <Link to="/agent">Agent</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>

    <Link style={{color:"white"}}to="/properties" className="view">View Properties</Link>
    </div>
     </header>

    </>
   )

}
export default Header;

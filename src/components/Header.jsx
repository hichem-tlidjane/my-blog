import { NavLink } from "react-router-dom";
import "../components/Header.css";
// import  "../../images/appartements.jpg"
function Header(){

    return (
        <>
        <div className="hero" tabIndex={0}>
            <h1 tabIndex={0}>Bienvenue Sur Mon Blog</h1>
        </div>
        <header>
            <div className="head-nav">
           
           </div>
            <nav className="barre">
                    <NavLink to="/">Articles</NavLink>
                    <NavLink to="/service" >Services</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    <NavLink to="/articles/create">New Article</NavLink>
            </nav>
        </header>
            <p tabIndex={0}>- « Donnez une nouvelle vie à vos espaces »</p>
        
        </>
    )
}

export default Header;
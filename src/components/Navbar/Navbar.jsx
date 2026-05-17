import React,{useContext, useState} from "react"
import "./Navbar.css"
import {assets} from "../../assets/assets"
import {Link} from 'react-router-dom';
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin, user, setUser }) => {
  const [menu, setMenu] = useState("home");

  const { getTotalCartAmount } = useContext(StoreContext);
  return (
    <div className="navbar">
      <Link to='/'><img src={assets.logo} alt="" className="logo"/></Link>
      <ul className="navbar-menu">
        <Link to='/' className={menu==="home"?'active' : ''} onClick={()=>setMenu('home')}>Home</Link>
        <a href="#explore-menu" className={menu==="menu"?'active' : ''} onClick={()=>setMenu('menu')}>Menu</a>
        <a href="#app-download" className={menu==="mobile-app"?'active' : ''} onClick={()=>setMenu('mobile-app')}>Mobile App</a>
        <a href="#footer" className={menu==="contact"?'active' : ''} onClick={()=>setMenu('contact')}>Contact</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/cart' ><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {user ? (
          <>
            <Link to="/account" className="account-link">{user.name || 'Account'}</Link>
            <button onClick={() => setUser(null)}>Logout</button>
          </>
        ) : (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        )}
      </div>
    </div>
  );
}

export default Navbar;
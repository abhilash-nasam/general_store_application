import React from "react";
import "./Header.css"
const Header = () => {


    // Important thing to do here
    
    const scrollToMenu = () => {
        const element = document.getElementById('explore-menu');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="header">
            <div className="header-contents">
                <h2>Order your favorite food here</h2>
                <p>Choose from a diverse selection of delicious meals</p>
                <button  className="view-menu-btn"onClick={scrollToMenu}>View Menu</button>
            </div>

        </div>
    )
}

export default Header;
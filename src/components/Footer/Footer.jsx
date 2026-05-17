import React from 'react';
import './Footer.css'
import { assets } from '../../assets/assets';

const Footer = () => {
    return(
        <div className='footer' id='footer'>
          <div className="footer-content">
             <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Order food & groceries. Discover best restaurants. Order online with the best details</p>
                <div className="footer-social-icons">
                    <a href="https://www.instagram.com/v_store_5055/" target="_blank" rel="noreferrer noopener">
                      <img src={assets.facebook_icon} alt="Facebook" />
                    </a>
                    <img src={assets.twitter_icon} alt="Twitter" />
                    <img src={assets.instagram_icon} alt="Instagram" />
                </div>
             </div>
             <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    l
                    
                    <li>Privacy Policy</li>
                </ul>

             </div>
             <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>Contact Us</li>
                    <li>Support</li>
                    <li>Feedback</li>
                </ul>


             </div>
         </div>
         <hr />
         <p className="footer-copyright">© 2026 SpiralStore.com. All rights reserved.</p>
        </div>
    )
}

export default Footer;
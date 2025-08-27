import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.jpg'
import instagram_icon from '../Assets/instagram_logo.svg'
import pintester_icon from '../Assets/pintester_icon.png'
import whatsaap_icon from '../Assets/whatsaap_icon.jpg'

const Footer = () => {
  return (
    <div className='footer'>
       <div className='footer-logo'>
         <img src={footer_logo} alt="" className='imgs1' />
         <p>SHOPPER</p>
         </div>
         <ul className="footer-links">
          <li>Compoany</li>
          <li>Products</li>
          <li>Offices</li>
          <li>About</li>
          <li>Contact</li>
         </ul>
         <div className="footer-social-icon">
          <div className="footer-icons-container">
            <img src={instagram_icon} alt="" className='imgs' />
          </div>
          <div className="footer-icons-container">
            <img src={pintester_icon} alt="" className='imgs'/>
          </div>
          <div className="footer-icons-container">
            <img src={whatsaap_icon} alt="" className='imgs' />
          </div>
         </div>
         <div className="footer-copyright">
          <hr />
          <p>Copyright @ 2023 - All Reserved</p>
         </div>
    </div>
  )
}

export default Footer

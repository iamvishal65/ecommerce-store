import { useContext, useRef, useState } from "react";
import "./Navbar.css"
import logos from '../Assets/logos.jpg';
import cart_icon from '../Assets/cart_icon.jpeg';
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import nav_dropdown from '../Assets/drop-down-icon.jpg'

const Navbar = () => {

   const [menu,setMenu]=useState("shop");
   const getTotalCartItems=useContext(ShopContext);
   const menuRef=useRef();

const dropdown_toggle=(e)=>{
  menuRef.current.classList.toggle('nav-menu-visible')
  e.target.classList.toggle('open')
}

return (
    <div className='navbar'>
      <div className="nav-logo">
      <img src={logos} alt="" id='img1' />
        
        <p>SHOPPER</p>
      </div>
      <img onClick={dropdown_toggle}  className="nav-dropdown" src={nav_dropdown} alt="" />
    
      <ul ref={menuRef}  className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>  {menu==="shop"? <hr/>:<></>}</li>

        <li onClick={()=>{setMenu("mens")}}> <Link style={{textDecoration:'none'}} to='/mens'>Men</Link> {menu==="mens"? <hr/>:<></>}</li>

        <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:'none'}} to='/women'>Women</Link> {menu==="womens"? <hr/>:<></>}</li>

        <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:'none'}} to='/kids'>Kids</Link> {menu==="kids"? <hr/>:<></>}</li>
      </ul>
      <div className="nav-login-cart">

        {localStorage.getItem('auth-token')
         ?<button onClick={()=>{localStorage.removeItem('auth-token'); window.location.replace('/')}}>logout</button>:
        <Link to='/login'><button>Login</button></Link>
      }
        
        

      
      <Link to='/cart'> <img  onClick={()=>{setMenu("cart")}} src={cart_icon} alt="" id='img2' /></Link>
        
        
        <div className="nav-cart-count">{getTotalCartItems.getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar

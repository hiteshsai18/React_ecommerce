import React,{useContext} from 'react'
import { Link } from 'react-router-dom'
import { HelloContext } from './App'
const Navbar = () => {
     const {cart,setCart}=useContext(HelloContext)
    return (
        <>
           <div id="navbar">
             <Link to="/" id="one">Home</Link>
            <Link to="/products" id="one">Products</Link>
            <Link to="/contact" id="one">Contact</Link>
            <Link id="one"><h1>{cart.length}</h1></Link>
           </div>
        </>
    )
}

export default Navbar
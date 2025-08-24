import React from "react";
import "./Header.css";

import { NavLink, Link} from "react-router-dom";
import {motion} from "framer-motion"
import { useNavigate } from "react-router-dom";
import  {FaShoppingCart, FaHeart, FaShoppingBag} from "react-icons/fa"
import {AiOutlineMenu} from "react-icons/ai";

import { useSelector } from "react-redux/es/exports";
import useAuth from "../custom-hooks/UserAuth";


const nav__link = [
    {
        path:"/",
        display:"Home"
    },

    {
        path:"/shop",
        display:"Shop"
    },

    {
        path:"/cart",
        display:"Cart"
    }
]
//const date = new Date().getFullYear()

const Header = () => {
    const totalQuantity = useSelector(state => state.cart.totalQuantity);

    const navigate = useNavigate();
    
    const goToShoppingBag = () => {
        navigate("/cart")
    }

    const{currentUser} = useAuth();

    return(
        <header className="header">
            <div className="container">
                <div className="row">

                    <div className="nav__wrapper">

                        <div className="logo">
                            <FaShoppingCart style={{fontSize:"30px"}}/>
                            
                            <div style={{fontSize:"20px",fontWeight:"bolder"}}>Multimart</div>
                            
                        </div>

                        <div className="navigation">
                            <ul className="menu">

                                {
                                    nav__link.map((items,index) => {
                                        return(
                                            
                                            <li key={index}>
                                                <NavLink to={items.path}>{items.display}</NavLink>
                                            </li>
                                            
                                        )
                                    })
                                }

                            </ul>
                        </div>

                        <div className="nav__icons">
                            
                            <span className="fav__icon">
                                <FaHeart style={{color:"red"}}/>
                                <span className="badge">1</span>
                            </span>

                            <span className="cart__icon" onClick={goToShoppingBag}>
                                <FaShoppingBag style={{color:"blue"}}/>
                                <span className="badge">{totalQuantity}</span>
                            </span>

                            <div className="fav__icon" style={{display:"flex",alignItems:"center",justifyContent:"space-around"}}>
                                
                                <motion.img whileTap={{scale:1.3}} src={currentUser ? currentUser.photoURL:"https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527__340.png" } alt="avatar" style={{height:"50px",width:"50px",borderRadius:"50px"}} />
                                
                                <div>
                                    {
                                        currentUser ? <h6>LogOut</h6> : <div>
                                            <Link to="/signup">SignUp</Link>
                                            <Link to="/login">Login</Link>
                                        </div>
                                    }
                                </div>
                            
                            </div>


                        </div>

                        <div className="mobile__menu">
                            <div>
                                <AiOutlineMenu style={{color:"blue",fontSize:"29px"}}/>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </header>

    )
}

export default Header;
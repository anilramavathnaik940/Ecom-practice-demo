import React from "react";
import CommonSection from "..//..//Components/UI/CommonSection";
import { Container,Row,Col } from "reactstrap";
import {AiFillDelete} from "react-icons/ai";
import { motion } from "framer-motion";
import { useDispatch,useSelector } from "react-redux";
import cartAction from "..//..//redux/Slice/CartSlice";

import "./cart.css";
import { Link } from "react-router-dom";

const Cart = () => {

    //const dispatch =  useDispatch();

    const cartItems = useSelector((state) => state.cart.cartItems);
    const totalAmount = useSelector((state) => state.cart.totalAmount)
    return(
        <section className="mt-2 pt-5">
            <CommonSection className="mt-5 pt-5" title="Cart Items"/>
            <Container>
                <Row>
                    <Col lg="9">

                        {
                            cartItems.length === 0 ? <h1>No Items to be added To The Cart</h1> : (

                                <table className="table bordered">
                                    <thead>
                                        <tr>
                                            <th>Image</th>
                                            <th>Title</th>
                                            <th>Price</th>
                                            <th>Qty</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>
    
                                    <tbody>
                                        {
                                            cartItems.map((item,index) => (<Tr item={item} key={index}/>))
                                        }
                                    </tbody>
                   
                                </table>
                            )
                        }


                    </Col>

                    <Col lg="3" style={{backgroundColor:"lightblue", borderRadius:"15px"}}>
                        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center",marginRight:"40px",paddingTop:"15px"}}>
                            <h6 style={{fontSize:"20px",fontStyle:"italic",color:"coral"}}>Subtotal</h6>
                            <span style={{fontSize:"20px",color:"blue"}}>${totalAmount}</span>
                        </div>

                        <h6 className="text-white pt-3">Taxes and Shipping will calculate in Checkout</h6>

                        <div className="mt-3 mr-5">
                            <button className="btn btn-dark w-100 mt-2"><Link to="/shop" style={{color:"white",listStyle:"none",textDecoration:"none"}}>Continue Shopping</Link></button>
                            <button className="btn btn-primary w-100 mt-3"><Link to="/login" style={{color:"white",listStyle:"none",textDecoration:"none"}}>Checkout</Link></button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

const Tr = ({item}) => {

    const dispatch = useDispatch();

    const deleteProduct = () => {
        dispatch(cartAction.deleteItem(item.id))
    }
    return (
        <tr style={{alignItems:"center"}}>
            <td>
                <img src={item.imageUrl} alt="tableImage" style={{height:"60px",width:"60px",borderRadius:"50%"}}/>
            </td>
            <td className="pt-4">{item.name}</td>
            <td className="pt-4">Rs  {item.price}</td>
            <td className="pt-4">{item.quantity}</td>
            <td className="pt-4">
                <motion.button 
                    whileTap={{scale:1.3}}
                    style={{border:"none",outline:"none",background:"white"}}
                    onClick={deleteProduct}
                >
                    <AiFillDelete style={{fontSize:"25px",transform:"1.3",color:"red"}}/>
                </motion.button>
            </td> 
        </tr>
    )
}

export default Cart;
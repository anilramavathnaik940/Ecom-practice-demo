import React from "react";
import { Container,Row,Col } from "reactstrap";
import CommonSection from "../Components/UI/CommonSection";

import { useSelector } from "react-redux";
import {Link} from "react-router-dom";

const CheckOut = () => {

    const totalQty = useSelector((state) => state.cart.totalQuantity);
    const totalAmount = useSelector((state) => state.cart.totalAmount);

    return(
        <section>
            <Container>
                <Row className="mt-5 pt-2">
                    <div className="fluid-container">
                        <CommonSection title="Checkout"/>
                    </div>

                    <Col xs="12" className="mt-4">
                        <h2 className="text-dark text-center fw-bolder" style={{fontStyle:"italic"}}>Adding Your Info</h2>
                    </Col>

                    <Col lg="8" md="6" className="pt-4">
                        <form>
                            <input type="text" placeholder="Enter Your Name" className="form-control w-100" style={{border:"1px solid black",borderRadius:"10px"}}/>
                            
                            <input type="email" placeholder="Enter Your Email" className="form-control w-100 mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>
                        
                            <input type="number" placeholder="Enter Phone number" className="form-control w-100  mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>

                            <input type="text" placeholder="Enter Address" className="form-control w-100  mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>
                        
                            <input type="text" placeholder="Enter City" className="form-control w-100  mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>                        

                            <input type="number" placeholder="Enter Postal Code" className="form-control w-100  mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>
                        
                            <input type="text" placeholder="Enter Country" className="form-control w-100  mt-2" style={{border:"1px solid black",borderRadius:"10px"}}/>
                        
                        </form>
                    </Col>

                    <Col lg="4" md="6" className="pt-3 ">
                        <div style={{backgroundColor:"black",borderRadius:"10px",margingLeft:"20px",margin:"8px"}}>

                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"8px"}}>
                                <h4 className="text-white fs-5 fw-bolder">Total Quantities</h4>
                                <p className="text-white fs-5 fw-bolder">{totalQty} items</p>
                            </div>

                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"8px"}} >
                                <h6 className="text-white fs-5 fw-bolder">SubTotal</h6>
                                <p className="text-white fs-5 fw-bolder">$ {totalAmount}</p>
                            </div>

                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"8px"}}>
                                <h5 className="text-white fs-5 fw-bolder">Shipping Free</h5>
                                <p className="text-white fs-5 fw-bolder">0 rs</p>
                            </div>
                            <hr  style={{ height:"4px",backgroundColor:"white"}} />
                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"8px"}}>
                                <h1 className="text-white fs-5 fw-bolder">Total Cost</h1>
                                <p className="text-white fs-5 fw-bolder">${totalAmount}</p>
                            </div>
                            
                            <div className="pt-2 m-2">
                                <button className="w-100 text-dark bg-white mb-3" style={{borderRadius:"10px",padding:"6px"}}>
                                    <Link to="/checkout" style={{textDecoration:"none",listStyle:"none",color:"black",fontSize:"20px",fontWeight:"900",fontStyle:"italic"}}>Place in Order</Link>
                                </button>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default CheckOut;
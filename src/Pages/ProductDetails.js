import React,{useEffect} from "react";

import productImages  from "../Data";
import { Container,Row, Col } from "reactstrap";
import {useParams} from "react-router-dom"
import CommonSection from "../Components/UI/CommonSection";
import {BiStar} from "react-icons/bi"
import {BsStarHalf} from "react-icons/bs";

import ProductList from "..//Components/UI/ProductList";
import { useDispatch } from "react-redux";
import { cartAction } from "..//redux/Slice/CartSlice";


const Productdetails = () => {

    const {id} = useParams();

    const products = productImages.find((item) => item.id === id);

    const{imageUrl,name,price,description,reviews,category} = products;

    const relatedProduct = productImages.filter((item) => item.category === category);

    const dispatch = useDispatch();

    const addToCart = () => {
        dispatch(cartAction.addItem({
            id,
            imageUrl,
            name,
            reviews,
            description,
            category
        }))
    }
    

    useEffect(() => {
        window.scrollTo(0,0)
    },[products])

    return(
        <section className="mt-4 pt-5">
            <CommonSection title="Product Details" />
            
            <Container >

                <Row>
                    
                    <Col lg="6">
                        <img src={imageUrl} alt="producDetails" style={{borderRadius:"15px",height:"450px",width:"100%"}}/>
                    </Col>
                    
                    <Col lg="6" className="mt-4 pr-4">
                        <h2>{name}</h2>

                        <div style={{background:"white", display:"flex",alignItems:"center",columnGap:"60px"}}>
                            <div>
                                <BiStar style={{color:"coral",fontSize:"22px"}} />
                                <BiStar style={{color:"coral",fontSize:"22px"}}/>
                                <BiStar style={{color:"coral",fontSize:"22px"}} />
                                <BiStar style={{color:"coral",fontSize:"22px"}}/>
                                <BsStarHalf style={{color:"coral",fontSize:"22px"}}/>
                            </div>
                            <div style={{color:"coral",fontSize:"25px"}}>{reviews} (ratings)</div>
                        </div>

                        <h6 className="mt-3">${price}</h6>

                        <h3 className="mt-3">{description}</h3>
                        
                        <button className="btn btn-dark text-white p-2 mt-3" style={{borderRadius:"10px"}} onClick={addToCart}>Add to Cart</button>
                    </Col>
                </Row>

                <section>
                    <Col xs="12" className="pt-4 mt-4 d-flex gap-5" >
                        <div>
                            <h5 className="w-auto">Description</h5>
                            <p>{description}</p>
                        </div>
                        
                        <div>
                            <p>Reviews {reviews}</p>
                        </div>
                    </Col>
            </section>

            <section>
                    <Col xs="12">
                        <h3 className="text-center text-info pt-3 mt-3" style={{fontSize:"45px",fontStyle:"italic",fontFamily:"Roboto",fontWeight:"bolder"}}>You Also Might Like This</h3>
                    </Col>

                    <ProductList data={relatedProduct} />
            </section>

            </Container>


        </section>
    )
}

export default Productdetails;
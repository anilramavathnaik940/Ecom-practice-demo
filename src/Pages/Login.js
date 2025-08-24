import React,{useState} from "react";
import CommonSection from "../Components/UI/CommonSection";
import { Container,Row,Col } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

import {signInWithEmailAndPassword} from "firebase/auth"
import { auth } from "../FirebaseDb"; 
import {toast} from "react-toastify";




const Login = () => {
    const navigate = useNavigate();

    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');
    const[loading,setLoading] = useState(false);

    const loginHere = async(e) => {
        e.preventDefault();
        setLoading(true);


        try {
            const userCredentials = signInWithEmailAndPassword(auth,email,password);

            const user = userCredentials.user;

            console.log(user);

            setLoading(false);

            toast.success("Successfully Login")

            navigate("/checkout")
        }
        catch(error){
            setLoading(false)
            toast.error(error.message)
        }
    }

    return(
        <section className="mt-5 pt-2">
            <div>
                <CommonSection title="Login Page"/>
            </div>

            <Container className="pt-3">
                <Row>
                    {
                        loading ? <Col lg="12"><h4 className="text-center pt-3 mt-4 text-primary fs-5 fw-5">Loading....</h4></Col> : (
                            <Col lg="9">
                                <div style={{backgroundColor:"black",borderRadius:"10px",height:"50vh",width:"auto"}}>
                                    <form className="m-3" onSubmit={loginHere}>
                                        <div>
                                            <h5 className="m-2 pt-3" style={{color:"white",marginTop:"5px"}}>Login with Email : </h5>
                                            <input type="email" placeholder="Enter Your email" value={email} onChange={(event) => setEmail(event.target.value)} className="form-control" style={{border:"1px solid black",borderRadius:"10px",margin:"10px"}}/ >
                                        </div>
                                        
                                        <div>
                                            <h5 className="m-2 pt-3" style={{color:"white",marginTop:"5px"}}>Enter Password </h5>
                                            <input type="password" placeholder="Enter Your Password" value={password} onChange={(event) => setPassword(event.target.value)} className="form-control " style={{border:"1px solid black",borderRadius:"10px"}}/>
                                        </div>
                                        <div className="mt-4">
                                            <button type="submit"  className="text-dark fs-5 fw-5 w-100 " style={{borderRadius:"15px",padding:"4px",fontWeight:"700"}}>Login</button>
                                            <h6 className="text-white fw-bolder fs-5 mt-2">Don't have an account 
                                            <span>
                                                <Link to="/signup" style={{fontWeight:"800",color:"coral",textDecoration:"none",listStyle:"none",marginLeft:"10px"}}>Create or SignUp Here</Link>
                                            </span>
                                            </h6>
                                        </div>
                                    </form>
                                </div>
                            </Col>
                        )
                    }
                </Row>
            </Container>

        </section>
    )

};

export default Login;
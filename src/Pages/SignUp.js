import React,{useState} from "react";
import CommonSection from "../Components/UI/CommonSection";
import { Container,Row,Col } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import {createUserWithEmailAndPassword, updateProfile} from "firebase/auth";

import {ref, uploadBytesResumable, getDownloadURL} from "firebase/storage";

import { storage } from "..//FirebaseDb";
import {setDoc ,doc} from "firebase/firestore"
import {toast} from "react-toastify"
import { db } from "..//FirebaseDb";

import {auth} from "..//FirebaseDb";


const SignUp = () => {
    const navigate = useNavigate();

    const[user,setUser] = useState('')
    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');
    const[file,setFile] = useState(null);
    const[loading,setLoading] = useState(false);
 

    const signUp = async(e) => {
        e.preventDefault();
        setLoading(true)

        try{
            const userCredentials = await createUserWithEmailAndPassword(
                auth,
                email,
                password,
            );
            
            const user = userCredentials.user;
            
            const storageRef = ref(storage, `images/${Date.now() + user}`);
            const uploadTask = uploadBytesResumable(storageRef, file)
            
            uploadTask.on((error) => {
                toast.error(error.message)
            }, () => {
                getDownloadURL(uploadTask.snapshot.ref).then(async(downloadUrl) => {
                    await updateProfile(user, {
                        displayName: user,
                        photoURL:downloadUrl,
                    });

                    await setDoc(doc(db, 'users', user.uid), {
                        uid:user.uid,
                        displayName:user,
                        email,
                        photoURL:downloadUrl,
                    });
                });
            });

            setLoading(false)

            toast.success("Account created Successfullly")
            navigate("/login")

        } catch(error) {
            setLoading(false)
            toast.error("something went wrong")
        }
    }


    return(
        <section className="mt-5 pt-2">
            <div>
                <CommonSection title="SingUp"/>
            </div>

            <Container className="pt-3">
                <Row>
                    {
                        loading ? <Col lg="12"><h4 className="text-center pt-3 text-danger fw-5 fs-5">Loading.....</h4></Col>: (
                            <Col lg="9">
                            <div style={{backgroundColor:"black",borderRadius:"10px",height:"70vh",width:"auto"}}>
                                <form className="m-3 auth_form" onSubmit={signUp}>
    
                                    <div>
                                        <h5 className="m-2 pt-3" style={{color:"white",marginTop:"5px"}}>User Name : </h5>
                                        <input type="text" placeholder="Enter Usetname" value={user} onChange={(event) => setUser(event.target.value)} className="form-control" style={{border:"1px solid black",borderRadius:"10px"}}/ >
                                    </div>
    
                                    <div>
                                        <h5 className="m-2 pt-3" style={{color:"white",marginTop:"5px"}}>Enter Email : </h5>
                                        <input type="email" placeholder="Enter Your email" value={email} onChange={(event) => setEmail(event.target.value)} className="form-control" style={{border:"1px solid black",borderRadius:"10px"}}/ >
                                    </div>
                                    
                                    <div>
                                        <h5 className="m-2 pt-3" style={{color:"white",marginTop:"5px"}}>Enter Password </h5>
                                        <input type="password" placeholder="Enter Your Password" value={password} onChange={(event) => setPassword(event.target.value)} className="form-control " style={{border:"1px solid black",borderRadius:"10px"}}/>
                                    </div>
    
                                    <div className="pt-3">
                                        <input type="file" onChange={(event) => setFile(event.target.files[0])} style={{border:"1px solid black",borderRadius:"10px"}}/>
                                        <p className="text-white">No files to be chooesn</p>
                                    </div>
    
                                    <div className="mt-4">
                                        <button type="submit" className="text-dark fs-5 fw-5 w-100 " style={{borderRadius:"15px",padding:"4px",fontWeight:"700"}}>Create an Account</button>
                                        <h6 className="text-white fw-bolder fs-5 mt-2">Already have an account 
                                        <span>
                                            <Link to="/login" style={{fontWeight:"800",color:"coral",textDecoration:"none",listStyle:"none",marginLeft:"10px"}}>Login Here</Link>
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

export default SignUp;
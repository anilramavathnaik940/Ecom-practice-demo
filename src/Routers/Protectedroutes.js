import React from "react";
import useAuth from "../custom-hooks/UserAuth";
import { Navigate } from "react-router-dom";

const Protected = ({children}) => {
    const {currentUser} = useAuth();

    return currentUser ? children : <Navigate to="/login" />
}

export default Protected;
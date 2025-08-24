import React from "react";

import { Container} from "reactstrap";
import "./Commonsection.css";

const CommonSection = ({title}) => {
    return(
        <div className="fluid-container common__section mt-3 pt-3">
            <Container className="text-center">
                <h1 className="text-dark">{title}</h1>
            </Container>

        </div>
    )
}

export default CommonSection;
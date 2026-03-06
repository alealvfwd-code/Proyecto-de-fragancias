import React from "react";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import ManageFragrances from "../pages/ManageFragrances";


const Routing =()=> {

    return(
        <Router>
            <Routes>
                <Route path="/" element={<ManageFragrances/>}/>
                <Route path="/manage" element={<ManageFragrances/>}/>
            </Routes>
        </Router>

    )

}

export default Routing
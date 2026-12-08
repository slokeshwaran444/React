import {Link, Outlet} from "react-router-dom";

function Mainpage(){
    return(
        <>
        <h1>This is React Intro</h1>
        <Link to="/UseEffect">UseEffect</Link>
        <Link to="/Detail">Detail</Link>
        <Link to="/Studentdata">Studentdata</Link>
        <Link to="/Api">Api</Link>
        <Outlet></Outlet>
        </>
    )

}

export default Mainpage;
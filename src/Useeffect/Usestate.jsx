import { useState } from "react";
function Usestate() {
    const[name,setname]=useState("Hello");
    return(
        <>
        <h1>{name}</h1>
        <button onClick={()=>setname("Hello World")}>Click</button>
        </>
    )
}

export default Usestate;
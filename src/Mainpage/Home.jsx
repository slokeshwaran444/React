import { useState } from "react";
function Home(){
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[disp,setDisp]=useState({
        name:"",
        age:""
    });
    function view(){
        setDisp({
            name:name,
            age:age
        })
    } 
    return(
        <>
        <h1>Home Page</h1>
        <input type="text" placeholder="Enter Name" onChange={(e)=>setName(e.target.value)}></input>
        <input type="text" placeholder="Enter Age" onChange={(e)=>setAge(e.target.value)}></input>
<button type="submit" onClick={view}>Submit</button>


        </>
    )
}

export default Home;
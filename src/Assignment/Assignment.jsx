import { useState } from 'react';
import { useEffect } from 'react';


function Hello(){
    const [name,setName]=useState("Hello");
    
    useEffect(()=>{
        console.log("useEffect called-WELCOME STUDENTS");
    },[]);
    return(
        <>
<button onClick={() => setName("Welcome")}>
    Click me to change the text
</button>
<h1>{name}</h1>
<form>
    <label>Username:</label>
    <input type="text" placeholder="Enter your Username"></input>
    <br></br>
    <label>Password:</label>
    <input type="password" placeholder="Enter your Password"></input>
    <br></br>
    <button className="log" type="submit" style={{backgroundColor:"blue",color:"white",borderRadius:"10px"}}>Login</button>
</form>
        </>
    )
}

export default Hello;
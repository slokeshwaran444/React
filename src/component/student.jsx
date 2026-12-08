import { useState } from 'react';
function Student(){
    const[name,setname]=useState("");
    const[age,setage]=useState("");
    const[password,setpassword]=useState("");
    
    return(   
         <>
    <form>
        <label>Student Name</label>
        <input type="text" placeholder="Enter Name" onChange={(e)=>setname(e.target.value)}></input>
        <label>Student age</label>
        <input type="number" placeholder="Enter age" onChange={(e)=>setage(e.target.value)}></input>
        <label>Password</label>
        <input type="password" placeholder="Enter Password" onChange={(e)=>setpassword(e.target.value)}></input>
        <p>{name}</p>
        <p>{age}</p>
        <p>{password}</p>
    
        <button>Submit</button>
    </form>
    </>
    )
}

export default Student;
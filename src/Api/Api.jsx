import { useState } from "react";
import axios from "axios";




function Api(){
const[name,setname]=useState("");
const[age,setage]=useState("");
const[college,setcollege]=useState("");
const[output,setoutput]=useState({});
async function getdata(){
    const inputdata={
        name,age,college
    }
    try{
    const res=await axios.post("https://jsonplaceholder.typicode.com/posts",inputdata);
    console.log(res);
    const r=await res.data;
    setoutput(r);
    }
    catch(err){
        console.log(err);
    }


}
return(
    <>
    <input placeholder="Enter your name"></input>
    <input placeholder="Enter your age"></input>
    <input placeholder="Enter your college"></input>
    <button onClick={getdata}>  Submit</button>
    </>
)
}

export default Api;
import { useEffect,useState } from "react";

function UseEffect() {
    const[count,setCount]=useState(0);
    const[variable,setVariable]=useState("");
    useEffect(()=>{
        console.log("welcome students")
    }
,[]);
useEffect(()=>{
    console.log("Button has clicked");
},[variable]);
useEffect(()=>{
    console.log("count has changed");
},[count]);
return(
    <>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)}>count</button>
    <button onClick={() => setVariable("Hello")}>
                Click me
            </button>

    </>

)
}

export default UseEffect;
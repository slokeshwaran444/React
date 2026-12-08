import First from "./component/First";

function Form(){
    const names = "Lokesh,Waran,ganesh";
    return(
        
        <>
            <input type="text" placeholder="enter your name"></input>
            <First m={names}></First>
        </>
    )
}

export default Form;
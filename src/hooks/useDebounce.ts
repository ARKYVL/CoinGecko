import { useState,useEffect } from "react";



export function useDebounce(value:string,delay:number=300){
const [val,setVal]=useState(value);
    useEffect(()=>{
        const timerId=setTimeout(()=>setVal(value),delay);
    
        return ()=>clearTimeout(timerId)
        
},[value,delay])
return val;
}
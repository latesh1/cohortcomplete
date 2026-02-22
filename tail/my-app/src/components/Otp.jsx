import { useRef,useState } from "react"
import { Button } from "./Button";

export function Otp({number}){
    const ref = useRef(Array(number).fill(0));
    // const ref1 = useRef();    
    // const ref2 = useRef();    
    // const ref3 = useRef();    
    // const ref4 = useRef();    
    // const ref5 = useRef();    
    // const ref6 = useRef();    
    // const[inputboxval1,setinputboxval1]=useState("");
    // const[inputboxval2,setinputboxval2]=useState("");
    // const[inputboxval3,setinputboxval3]=useState("");
    // const[inputboxval4,setinputboxval4]=useState("");
    // const[inputboxval5,setinputboxval5]=useState("");
    // const[inputboxval6,setinputboxval6]=useState("");
    const [disabled,setdisabled]= useState(true);
    
     return <div className="flex justify-center">
       {Array(number).fill(1).map((x,index)=>  <SubOtpBox key={index} 
       reference={(e)=>ref.current[index]=e} 
        onDone={()=>{ 
            if(index+1>=number){
                return
            }
            ref.current[index+1].focus()
        }} goBack={()=>{
            if(index==0){
                return
            }
            ref.current[index-1].focus()

        }}/>)}
      
        {/* <SubOtpBox  reference ={ref2} onDone={()=>{
            ref3.current.focus()
        }} goBack={()=>{
            
        }}/>
        <SubOtpBox reference={ref3} onDone={()=>{
            ref4.current.focus()
        }} goBack={()=>{
            
        }}/>
        <SubOtpBox reference={ref4} onDone={()=>{
            ref5.current.focus()
        }} goBack={()=>{
            
        }}/>
        <SubOtpBox reference={ref5}onDone={()=>{
            ref6.current.focus()
        }} goBack={()=>{
            
        }}/>
        <SubOtpBox reference={ref6}onDone={()=>{
            setdisabled(false);
        }} goBack={()=>{
            
        }}/> */}
        <br></br>
        <Button disabled={disabled}>Sign up</Button>
  
     </div>
}
function SubOtpBox({
    reference,onDone,goBack
}){
    const[inputboxval,setinputboxval]= useState("");
    return <div>
   <input type ="text" ref ={reference} 
   onKeyUp={(e)=>{
    if(e.key=="Backspace"){
        goBack()
    }
   }}
   onChange={(e)=>{
    const val = e.target.value
    
     if(val=="1"||val=="2"||val=="3"||val=="4"||val=="5"
        ||val=="6"||val=="7"||val=="8"||val=="9"
    ){
        setinputboxval(val);
         onDone()
    }
    else{

    }
   }}
   className="m-1 w-[40px] h-[50px] 
   rounded-2xl outline-none px-4 text-white"
   style={{
    background:"#19406a"
   }}
   >

   </input>
    </div>
}
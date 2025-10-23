"use client";
import {useRouter} from "next/navigation";
export default function Login(){
  let email="";
  let password="";
  const router=useRouter();
    return(
        <center>
          <div style={{backgroundColor:"black",height:"100vh"}}>
        <div style={{fontSize:"30px",fontWeight:"bold",color:"white",fontFamily:"bold",color:"black"}}>Login Page</div>
        <div style={{display: "flex",flexDirection:"column",gap:"20px",marginTop:"20px",alignItems:"center"}}>
        <input placeholder="    Email/USername" style={{background:"grey",width:"400px",height:"50px",borderRadius:"20px"}}
        onChange={(event)=>{
         let emailValue=event.target.value;
         console.log(emailValue);
         email=emailValue;
        }}/>
        <input placeholder="   Password" style={{background:"grey",width:"400px",height:"50px",borderRadius:"20px"}}
         onChange={(event)=>{
         let passwordValue=event.target.value;
         console.log(passwordValue);
         password=passwordValue;
        }} />

        <button style={{width:"100px",height:"50px",backgroundColor:"rgba(237, 69, 40, 1)",borderRadius:"20px"}}
        onClick={(event)=>{
          console.log(email);
            console.log(password);
            router.push(`/home`);
        }}>Login</button>
        </div>
        </div>
        </center>   
  )
} 
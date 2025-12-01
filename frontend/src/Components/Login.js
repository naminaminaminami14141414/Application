import React, { useState } from 'react'
import axios from'axios'
import {useNavigate} from 'react-router-dom'

export const Login = () => {
   const [email,setEmail]=useState("")
   const [password,setPassword]=useState("")
   const [message,setmessage]=useState("")
   const navigate=useNavigate();
   const api=process.env.REACT_APP_URL
    console.log(api)
  const handleSubmit=(e)=>{
    e.preventDefault();
    const data={
      email,
      password
    }
    console.log("Sending".data)
    axios.post(`${api}login/`,data)
    .then((response)=>{
     const msg=response.data.message
     if(msg==="Login successful"){
        navigate('/home',{state:{email}})
     }else{
       setmessage(response.data.message) 
     }
        
      setmessage(response.data.message)
    })
    .catch((error)=>{
      setmessage(error.message)
    })
  }
    

  return (
    <div>
        <h3><center>Welcome to Login Page</center></h3>

        <form onSubmit={handleSubmit}>
        <label>Email:</label><br></br>
                <input type='text'placeholder='Enter your Email' id='email' value={email} onChange={(e)=>setEmail(e.target.value)} required/><br></br>
                <label>Password:</label><br></br>
                <input type='text'placeholder='Enter your Password'id='password' value={password} onChange={(e)=>setPassword(e.target.value)} required/><br></br>
                <button type="submit">Login</button>
                {message && <p>{message}</p>}
            
        </form>
                

      
    </div>
  )
}

export default Login
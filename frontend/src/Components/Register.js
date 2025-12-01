import React from 'react'
import {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export const Register = () =>{
    const [firstname,setFirstname]=useState("")
    const [lastname,setLastname]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [Confirmpassword,setConfirmpassword]=useState("")
    const [registernumber,setRegisternumber]=useState("")
    const [phonenumber,setPhonenumber]=useState("")
    const [address,setAddress]=useState("")
    const [Message,setMessage]=useState("")
    const api=process.env.REACT_APP_URL
    console.log(api)
    const navigate=useNavigate();
const handleSubmit=(e)=>{
    e.preventDefault();
     const data={
        firstname,lastname,email,password,Confirmpassword,registernumber,phonenumber,address
     }
     console.log(data)
     axios.post(`${api}data/`,data)
     .then((response)=>{
       setMessage(response.data.Message)
     })

     .catch((error)=>{

        if (error.response && error.response.data && error.response.data.Message) {
            setMessage(error.response.data.Message); 
        } else {

            setMessage(`An error occurred: ${error.message}`); 
        }
     })

}

    const handlelogin=()=>
        navigate('/log')
    

    return(
        <div>
            
                <h1>Welcome to register page</h1>
            
            <form onSubmit={handleSubmit}>
               
                <label>First Name:</label><br></br>
                <input type='text'placeholder='Enter your Firstname' id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)}/><br></br>
                <label>Last Name:</label><br></br>
                <input type='text'placeholder='Enter your Lastname' id='lastname' value={lastname} onChange={(e)=>setLastname(e.target.value)}/><br></br>
                <label>Email:</label><br></br>
                <input type='text'placeholder='Enter your Email' id='email' value={email} onChange={(e)=>setEmail(e.target.value)}/><br></br>
                <label>Password:</label><br></br>
                <input type='text'placeholder='Enter your Password'id='password' value={password} onChange={(e)=>setPassword(e.target.value)}/><br></br>
                <label>Confirm Password:</label><br></br>
                <input type='text'placeholder='Confirm your Password' id='Confirmpassword' value={Confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)}/><br></br>
                <label>Register Number:</label><br></br>
                <input type='text'placeholder='Enter your Register Number' id='registernumber' value={registernumber} onChange={(e)=>setRegisternumber(e.target.value)}/><br></br>
                <label>Phonenumber:</label><br></br>
                <input type='text'placeholder='Enter your Phonenumber' id='phonenumber' value={phonenumber} onChange={(e)=>setPhonenumber(e.target.value)}/><br></br>
                <label>Address:</label><br></br>
                <input type='text'placeholder='Enter your Address' id='address' value={address} onChange={(e)=>setAddress(e.target.value)}/><br></br>
                <button>Register</button>
                {Message && <p>{Message}</p>}
               
            </form>
            <button onClick={handlelogin}>Login</button>
            
        </div>
    )

}
export default Register
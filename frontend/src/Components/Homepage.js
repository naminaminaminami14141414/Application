import React from 'react'
import { useLocation } from 'react-router-dom'

export const Homepage = () =>{
    const location=useLocation();
    const email=location.state.email
    return(
        <div>
            <h1>Welcome to Homepage of Website</h1>
            <h1>{email}</h1>
        </div>
    )

}
export default Homepage
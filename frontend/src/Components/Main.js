import React from 'react'
import {BrowserRouter, Route, Routes,Link} from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Homepage from './Homepage'

const Main = () => {
    return(
        <div>
        
            <BrowserRouter>
            <Link to="/">Register</Link>
            <Link to="/">Login</Link>
            <Routes>
                <Route path='/' element={<Register/>}/>
                <Route path='/log' element={<Login/>}/>
                <Route path='/home' element={<Homepage/>}/>
            </Routes>
            </BrowserRouter>
        </div>
)

}
export default Main
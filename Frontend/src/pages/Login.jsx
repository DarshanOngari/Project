import React, { useState } from 'react'
import Button from '../components/Button'
import { useNavigate } from "react-router";

const Login = () => {

  const[email,setEmail] = useState('')
  const[password,setPassword] = useState('')
  const navigate = useNavigate();

  const handleLogin =(e) =>{
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem('user'))
    

    if(storedUser && storedUser.email === email && storedUser.password === password){
      alert("Login SucessFull")
      localStorage.setItem('isLoggedIn','true')
      navigate('/shop')
    }
    else{
      alert("Invalid Email or Password")
    }

  }


  return (
    <>
        <form className='form' onSubmit={handleLogin}>
            <div className="myform">
                <h2>Login</h2>
                <label>Email Address: </label>
               <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} required/>
                <label>Passowrd: </label>
                <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} required/>
                <Button title={"Submit"} />
            </div>    
        </form>
    </>
  )
}

export default Login
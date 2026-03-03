import React, { useState } from 'react'
import Button from '../components/Button'
import { useNavigate } from "react-router";
import axios from 'axios'

const Login = () => {

  const[email,setEmail] = useState('')
  const[password,setPassword] = useState('')
  const navigate = useNavigate();

  const handleLogin = async (e) =>{
    e.preventDefault();
    // const storedUser = JSON.parse(localStorage.getItem('user'))
    const user = {email,password}
    const res = await axios.post("http://localhost:3000/api/auth/login",user)
    console.log(res.data)

    // if(storedUser && storedUser.email === email && storedUser.password === password){
    //   alert("Login SucessFull")
    //   localStorage.setItem('isLoggedIn','true')
    //   navigate('/shop')
    // }
    // else{
    //   alert("Invalid Email or Password")
    // }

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
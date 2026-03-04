import React, { useState } from 'react'
import Button from '../components/Button'
import { useNavigate } from "react-router-dom";
import axios from 'axios'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    // const storedUser = JSON.parse(localStorage.getItem('user'))
    const user = { email, password }

    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", user)
      console.log(res.data)
      
      const {token, userdata} = res.data

      localStorage.setItem("token",token)
      localStorage.setItem("user",JSON.stringify(userdata))
      localStorage.setItem('isLoggedIn','true')

      alert("Login Sucessfull")
      navigate('/shop')
    } catch(error) {
      console.log(error)
      alert(error.response?.data?.message || "Login failed")
    }

  }


  return (
    <>
      <form className='form' onSubmit={handleLogin}>
        <div className="myform">
          <h2>Login</h2>
          <label>Email Address: </label>
          <input type="email" value={email} onChange={(e) => { setEmail(e.target.value) }} required />
          <label>Passowrd: </label>
          <input type="password" value={password} onChange={(e) => { setPassword(e.target.value) }} required />
          <Button title={"Submit"} />
        </div>
      </form>
    </>
  )
}

export default Login

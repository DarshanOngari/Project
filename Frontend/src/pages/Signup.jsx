import { useState } from 'react'
import Button from '../components/Button'
import { useNavigate } from "react-router";

const Signup = () => {

  const[email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const navigate = useNavigate()

  const handleSignUp = (e) =>{
    e.preventDefault();
    const user ={email,password}
    localStorage.setItem('user',JSON.stringify(user))
    alert("SignUp SucessFull")
    navigate('/login')

  }

  return (
     <>
        <form className='form' onSubmit={handleSignUp}>
            <div className="myform">
                <h2>SignUp</h2>
                <label>Name: </label>
                <input type="text" />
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

export default Signup
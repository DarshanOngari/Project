import { useState } from 'react'
import Button from '../components/Button'
import { useNavigate } from "react-router";
import axios from 'axios'

const Signup = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const navigate = useNavigate()

  const handleSignUp = async (e) => {
    e.preventDefault();
    const user = { email, password, name, role: 'user' }
    // localStorage.setItem('user',JSON.stringify(user))
    try {
      await axios.post("http://localhost:3000/api/auth/signup", user)
      alert("SignUp SucessFull")
      navigate('/login')
    } catch (error) {
      alert(error)
    }


  }

  return (
    <>
      <form className='form' onSubmit={handleSignUp}>
        <div className="myform">
          <h2>SignUp</h2>
          <label>Name: </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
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

export default Signup
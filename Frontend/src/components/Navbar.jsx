import { useState } from 'react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  const navigate = useNavigate();

  const handleLogout = () =>{
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }
  return (
    <nav className={`nav ${isOpen ? 'open' : ''}`}>
      <Link to={'/'} ><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="Logo" /></Link>
      <button
        className="nav-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        ☰
      </button>
      <ul>
        <li><a href='/'>Home</a></li>
        <li><a href='/shop'>Shop</a></li>
        <li><a href='/about'>About</a></li>
        <li><a href='/contact'>Contact</a></li>
        <li><a href='/cart'>Cart</a></li>
      </ul>

      {!isLoggedIn ? 
      <div className='nav-button'>
        <Link to="/login" ><Button title={"Login"} /></Link>
        <Link to="/signup" ><Button title={"SignUp"} /></Link>
      </div>
      :
      <div className='nav-button'>
        <Button title={"Logout"} onClick={handleLogout}/>
      </div>
      }
      

    </nav>
  )
}

export default Nav
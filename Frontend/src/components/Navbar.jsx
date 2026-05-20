import { useState } from 'react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  const user = JSON.parse(localStorage.getItem("user") || "null")
  const isAdmin = user?.role === "admin";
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
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/shop'>Shop</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
        <li><Link to='/cart'>Cart</Link></li>
        {isAdmin && (
          <>
            <li><Link to="/admin/addproduct">Manage Product</Link></li>
            <li><Link to="/admin/category">Manage Category</Link></li>
          </>
        )}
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
import { useState } from 'react'
import Button from './Button'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className={`nav ${isOpen ? 'open' : ''}`}>
      <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="Logo" />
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
      <div className='nav-button'>
        <Button title={"Login"} />
        <Button title={"SignUp"} />
      </div>

    </nav>
  )
}

export default Nav
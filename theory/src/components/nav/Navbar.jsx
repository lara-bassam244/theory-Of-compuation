import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav>
        <ul>
            <li><Link to={'/'}>nfaToDfa</Link></li>
            <li><Link to={'/Dafsa'}>Dafsa</Link></li>
        </ul>
    </nav>
  )
}

export default Navbar
import React from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={assets.logo} alt="" className="logo" />
    <div>
      <img src={assets.profile_image} alt="" className="profile" />
      <p>Quick support</p>
      </div>
    </div>
  )
}

export default Navbar
